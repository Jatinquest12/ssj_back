var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { MovementReferenceType, MovementType, OrderStatus, OrderType, UserRole, } from '../../common/enums/domain.enums.js';
import { AuditService } from '../audit/audit.service.js';
import { DocumentsService } from '../documents/documents.service.js';
import { ShipmentEntity } from '../shipments/entities/shipment.entity.js';
import { StockService } from '../stock/stock.service.js';
import { OrderItemEntity } from './entities/order-item.entity.js';
import { OrderEntity } from './entities/order.entity.js';
let OrdersService = class OrdersService {
    orderRepo;
    orderItemRepo;
    shipmentRepo;
    dataSource;
    stockService;
    documentsService;
    auditService;
    constructor(orderRepo, orderItemRepo, shipmentRepo, dataSource, stockService, documentsService, auditService) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.shipmentRepo = shipmentRepo;
        this.dataSource = dataSource;
        this.stockService = stockService;
        this.documentsService = documentsService;
        this.auditService = auditService;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.orderRepo
            .createQueryBuilder('order')
            .leftJoinAndSelect('order.supplier', 'supplier')
            .leftJoinAndSelect('order.buyer', 'buyer')
            .leftJoinAndSelect('order.warehouse', 'warehouse')
            .leftJoinAndSelect('order.shipment', 'shipment')
            .leftJoinAndSelect('order.items', 'items')
            .leftJoinAndSelect('items.product', 'product')
            .leftJoinAndSelect('items.batch', 'batch')
            .orderBy('order.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.orderType) {
            qb.andWhere('order.orderType = :orderType', {
                orderType: query.orderType,
            });
        }
        if (query.status) {
            qb.andWhere('order.status = :status', { status: query.status });
        }
        if (query.search) {
            qb.andWhere('(order.orderNumber ILIKE :q OR buyer.companyName ILIKE :q OR supplier.companyName ILIKE :q OR shipment.blNumber ILIKE :q OR shipment.containerNumber ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return {
            items: items.map((o) => ({
                ...o,
                totalValue: Number(o.totalValue),
                items: (o.items ?? []).map((i) => ({
                    ...i,
                    quantity: Number(i.quantity),
                    unitPrice: Number(i.unitPrice),
                    lineTotal: Number(i.lineTotal),
                })),
            })),
            total,
            page,
            limit,
        };
    }
    async findOne(id) {
        const order = await this.orderRepo.findOne({
            where: { id },
            relations: {
                supplier: true,
                buyer: true,
                warehouse: true,
                shipment: true,
                items: {
                    product: true,
                    batch: true,
                },
            },
        });
        if (!order)
            throw new NotFoundException('Order not found');
        const compliance = order.shipment
            ? await this.documentsService.validateShipmentCompliance(order, order.shipment)
            : { isCompliant: true, missingDocuments: [] };
        return {
            ...order,
            totalValue: Number(order.totalValue),
            items: (order.items ?? []).map((i) => ({
                ...i,
                quantity: Number(i.quantity),
                unitPrice: Number(i.unitPrice),
                lineTotal: Number(i.lineTotal),
            })),
            compliance,
        };
    }
    async create(dto, actor, enquiryId) {
        const savedOrder = await this.dataSource.transaction(async (manager) => {
            const oRepo = manager.getRepository(OrderEntity);
            const iRepo = manager.getRepository(OrderItemEntity);
            const sRepo = manager.getRepository(ShipmentEntity);
            const prefix = dto.orderType === OrderType.EXPORT ? 'EXP' : 'IMP';
            const year = new Date().getFullYear();
            const count = await oRepo.count();
            const orderNumber = `${prefix}-${year}-${String(count + 1).padStart(4, '0')}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
            let totalValue = 0;
            const computedItems = dto.items.map((item) => {
                const unitPrice = Number(item.unitPrice ?? 0);
                const lineTotal = Number((Number(item.quantity) * unitPrice).toFixed(2));
                totalValue += lineTotal;
                return { ...item, unitPrice, lineTotal };
            });
            const order = await oRepo.save(oRepo.create({
                orderNumber,
                orderType: dto.orderType,
                status: OrderStatus.ENQUIRY,
                supplierId: dto.supplierId ?? null,
                buyerId: dto.buyerId ?? null,
                enquiryId: enquiryId ?? null,
                warehouseId: dto.warehouseId,
                currency: dto.currency ?? 'INR',
                totalValue: totalValue.toFixed(2),
                notes: dto.notes?.trim() ?? null,
                createdById: actor.id,
            }));
            for (const item of computedItems) {
                await iRepo.save(iRepo.create({
                    orderId: order.id,
                    productId: item.productId,
                    batchId: item.batchId ?? null,
                    quantity: Number(item.quantity).toFixed(3),
                    unitPrice: item.unitPrice.toFixed(2),
                    lineTotal: item.lineTotal.toFixed(2),
                }));
            }
            await sRepo.save(sRepo.create({
                orderId: order.id,
                portOfLoading: dto.shipment?.portOfLoading?.trim() ?? null,
                portOfDischarge: dto.shipment?.portOfDischarge?.trim() ?? null,
                destinationCountry: dto.shipment?.destinationCountry?.trim() ?? null,
                containerNumber: dto.shipment?.containerNumber?.trim() ?? null,
                blNumber: dto.shipment?.blNumber?.trim() ?? null,
                eta: dto.shipment?.eta ?? null,
                requiresEicInspection: dto.shipment?.requiresEicInspection ?? false,
            }));
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'ORDER_CREATED',
                entityType: 'ORDER',
                entityId: order.id,
                afterData: {
                    orderNumber: order.orderNumber,
                    orderType: order.orderType,
                    totalValue: order.totalValue,
                },
            }, manager);
            return order;
        });
        return this.findOne(savedOrder.id);
    }
    async update(id, dto, actor) {
        const order = await this.orderRepo.findOne({
            where: { id },
            relations: { shipment: true },
        });
        if (!order)
            throw new NotFoundException('Order not found');
        if (order.shipment?.stockDeducted) {
            throw new BadRequestException('Cannot modify items on an order after stock has been shipped/deducted');
        }
        await this.dataSource.transaction(async (manager) => {
            const oRepo = manager.getRepository(OrderEntity);
            const iRepo = manager.getRepository(OrderItemEntity);
            if (dto.supplierId !== undefined)
                order.supplierId = dto.supplierId;
            if (dto.buyerId !== undefined)
                order.buyerId = dto.buyerId;
            if (dto.warehouseId !== undefined)
                order.warehouseId = dto.warehouseId;
            if (dto.currency !== undefined)
                order.currency = dto.currency;
            if (dto.notes !== undefined)
                order.notes = dto.notes?.trim() || null;
            if (dto.items) {
                await iRepo.delete({ orderId: id });
                let totalValue = 0;
                for (const item of dto.items) {
                    const unitPrice = Number(item.unitPrice ?? 0);
                    const lineTotal = Number((Number(item.quantity) * unitPrice).toFixed(2));
                    totalValue += lineTotal;
                    await iRepo.save(iRepo.create({
                        orderId: id,
                        productId: item.productId,
                        batchId: item.batchId ?? null,
                        quantity: Number(item.quantity).toFixed(3),
                        unitPrice: unitPrice.toFixed(2),
                        lineTotal: lineTotal.toFixed(2),
                    }));
                }
                order.totalValue = totalValue.toFixed(2);
            }
            await oRepo.save(order);
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'ORDER_UPDATED',
                entityType: 'ORDER',
                entityId: id,
            }, manager);
        });
        return this.findOne(id);
    }
    async updateStatus(id, dto, actor) {
        await this.dataSource.transaction(async (manager) => {
            const oRepo = manager.getRepository(OrderEntity);
            const sRepo = manager.getRepository(ShipmentEntity);
            const order = await oRepo.findOne({
                where: { id },
                relations: {
                    items: { product: true },
                    shipment: true,
                },
            });
            if (!order)
                throw new NotFoundException('Order not found');
            const shipment = order.shipment ??
                (await sRepo.save(sRepo.create({ orderId: order.id })));
            const prevStatus = order.status;
            if (dto.status === OrderStatus.CANCELLED && shipment.stockDeducted) {
                throw new BadRequestException('Cannot cancel a shipped order after stock deduction; record a RETURN movement in Inventory instead.');
            }
            if (dto.status === OrderStatus.SHIPPED &&
                order.orderType === OrderType.EXPORT &&
                !shipment.stockDeducted) {
                for (const item of order.items) {
                    if (!item.batchId) {
                        throw new BadRequestException(`Batch allocation is required for ${item.product?.name ?? item.productId} before shipping`);
                    }
                }
                const compliance = await this.documentsService.validateShipmentCompliance(order, shipment, manager);
                if (!compliance.isCompliant) {
                    if (!dto.overrideCompliance) {
                        throw new BadRequestException({
                            message: 'Shipment blocked: mandatory compliance documents are missing or expired',
                            details: {
                                missingDocuments: compliance.missingDocuments,
                            },
                        });
                    }
                    if (actor.role !== UserRole.ADMIN) {
                        throw new ForbiddenException('Only Admin partners can override missing compliance documents');
                    }
                    if (!dto.overrideReason || dto.overrideReason.trim().length < 5) {
                        throw new BadRequestException('A clear overrideReason (at least 5 characters) is required when overriding compliance checks');
                    }
                    shipment.overrideReason = dto.overrideReason.trim();
                    shipment.overrideById = actor.id;
                    await this.auditService.record({
                        actorId: actor.id,
                        actorEmail: actor.email,
                        action: 'COMPLIANCE_OVERRIDE',
                        entityType: 'SHIPMENT',
                        entityId: shipment.id,
                        beforeData: {
                            missingDocuments: compliance.missingDocuments,
                        },
                        reason: shipment.overrideReason,
                    }, manager);
                }
                for (const item of order.items) {
                    await this.stockService.recordMovement({
                        productId: item.productId,
                        warehouseId: order.warehouseId,
                        batchId: item.batchId,
                        movementType: MovementType.OUTWARD,
                        quantity: Number(item.quantity),
                        unitCost: Number(item.unitPrice) || undefined,
                        referenceType: MovementReferenceType.SHIPMENT,
                        referenceId: shipment.id,
                        reason: `Auto-deduction on shipment for Order ${order.orderNumber}`,
                    }, actor, manager);
                }
                shipment.stockDeducted = true;
                shipment.shippedAt = new Date();
            }
            if (dto.status === OrderStatus.DELIVERED) {
                shipment.deliveredAt = new Date();
                if (order.orderType === OrderType.IMPORT &&
                    !shipment.stockReceived &&
                    order.items.every((i) => Boolean(i.batchId))) {
                    for (const item of order.items) {
                        await this.stockService.recordMovement({
                            productId: item.productId,
                            warehouseId: order.warehouseId,
                            batchId: item.batchId,
                            movementType: MovementType.INWARD,
                            quantity: Number(item.quantity),
                            unitCost: Number(item.unitPrice) || undefined,
                            referenceType: MovementReferenceType.ORDER,
                            referenceId: order.id,
                            reason: `Auto-inward on delivery for Import Order ${order.orderNumber}`,
                        }, actor, manager);
                    }
                    shipment.stockReceived = true;
                }
            }
            await sRepo.save(shipment);
            order.status = dto.status;
            await oRepo.save(order);
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'ORDER_STATUS_CHANGED',
                entityType: 'ORDER',
                entityId: order.id,
                beforeData: { status: prevStatus },
                afterData: { status: dto.status },
                reason: dto.overrideReason ?? null,
            }, manager);
        });
        return this.findOne(id);
    }
    async remove(id, actor) {
        const order = await this.orderRepo.findOne({
            where: { id },
            relations: { shipment: true },
        });
        if (!order)
            throw new NotFoundException('Order not found');
        if (order.shipment?.stockDeducted) {
            throw new BadRequestException('Cannot delete an order that has already deducted stock');
        }
        await this.orderRepo.softDelete(id);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'ORDER_DELETED',
            entityType: 'ORDER',
            entityId: id,
        });
        return { deleted: true };
    }
};
OrdersService = __decorate([
    Injectable(),
    __param(0, InjectRepository(OrderEntity)),
    __param(1, InjectRepository(OrderItemEntity)),
    __param(2, InjectRepository(ShipmentEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository,
        DataSource,
        StockService,
        DocumentsService,
        AuditService])
], OrdersService);
export { OrdersService };
//# sourceMappingURL=orders.service.js.map
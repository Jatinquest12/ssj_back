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
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EnquiryStatus, OrderType } from '../../common/enums/domain.enums.js';
import { AuditService } from '../audit/audit.service.js';
import { BuyerEntity } from '../buyers/entities/buyer.entity.js';
import { MailService } from '../mail/mail.service.js';
import { OrdersService } from '../orders/orders.service.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsService } from '../settings/settings.service.js';
import { EnquiryEntity } from './entities/enquiry.entity.js';
let EnquiriesService = class EnquiriesService {
    enquiryRepo;
    productRepo;
    buyerRepo;
    ordersService;
    mailService;
    settingsService;
    auditService;
    constructor(enquiryRepo, productRepo, buyerRepo, ordersService, mailService, settingsService, auditService) {
        this.enquiryRepo = enquiryRepo;
        this.productRepo = productRepo;
        this.buyerRepo = buyerRepo;
        this.ordersService = ordersService;
        this.mailService = mailService;
        this.settingsService = settingsService;
        this.auditService = auditService;
    }
    async submitPublic(dto, ipAddress) {
        if (dto.website && dto.website.trim().length > 0) {
            return {
                accepted: true,
                id: null,
                message: 'Thank you for your enquiry.',
            };
        }
        let productNameSnapshot = dto.productName?.trim() || null;
        let resolvedProductId = null;
        if (dto.productId) {
            const product = await this.productRepo.findOne({
                where: { id: dto.productId },
            });
            if (product) {
                resolvedProductId = product.id;
                productNameSnapshot = product.name;
            }
        }
        const saved = await this.enquiryRepo.save(this.enquiryRepo.create({
            name: dto.name.trim(),
            company: dto.company?.trim() ?? null,
            country: dto.country.trim(),
            email: dto.email.trim().toLowerCase(),
            phone: dto.phone?.trim() ?? null,
            productId: resolvedProductId,
            productNameSnapshot,
            quantity: dto.quantity.trim(),
            message: dto.message.trim(),
            status: EnquiryStatus.NEW,
            ipAddress: ipAddress ?? null,
        }));
        const settings = await this.settingsService.getOrCreate();
        await this.mailService.sendEnquiryNotification({
            name: saved.name,
            company: saved.company,
            country: saved.country,
            email: saved.email,
            phone: saved.phone,
            productName: saved.productNameSnapshot,
            quantity: saved.quantity,
            message: saved.message,
        }, settings.email);
        return {
            accepted: true,
            id: saved.id,
            message: 'Thank you. Your trade enquiry has been recorded and our team will respond shortly.',
        };
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.enquiryRepo
            .createQueryBuilder('enq')
            .leftJoinAndSelect('enq.product', 'product')
            .leftJoinAndSelect('enq.convertedOrder', 'convertedOrder')
            .orderBy('enq.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.status) {
            qb.andWhere('enq.status = :status', { status: query.status });
        }
        if (query.search) {
            qb.andWhere('(enq.name ILIKE :q OR enq.company ILIKE :q OR enq.country ILIKE :q OR enq.email ILIKE :q OR enq.productNameSnapshot ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return { items, total, page, limit };
    }
    async update(id, dto, actor) {
        const enq = await this.enquiryRepo.findOne({ where: { id } });
        if (!enq)
            throw new NotFoundException('Enquiry not found');
        if (dto.status !== undefined)
            enq.status = dto.status;
        if (dto.internalNotes !== undefined) {
            enq.internalNotes = dto.internalNotes?.trim() || null;
        }
        const saved = await this.enquiryRepo.save(enq);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'ENQUIRY_UPDATED',
            entityType: 'ENQUIRY',
            entityId: saved.id,
            afterData: { status: saved.status },
        });
        return saved;
    }
    async convertToOrder(id, dto, actor) {
        const enq = await this.enquiryRepo.findOne({ where: { id } });
        if (!enq)
            throw new NotFoundException('Enquiry not found');
        if (enq.convertedOrderId) {
            throw new BadRequestException('This enquiry has already been converted to an order');
        }
        let buyerId = dto.buyerId;
        if (!buyerId && (dto.orderType ?? OrderType.EXPORT) === OrderType.EXPORT) {
            let buyer = await this.buyerRepo.findOne({ where: { email: enq.email } });
            if (!buyer) {
                buyer = await this.buyerRepo.save(this.buyerRepo.create({
                    companyName: enq.company || enq.name,
                    contactPerson: enq.name,
                    email: enq.email,
                    phone: enq.phone,
                    country: enq.country,
                    notes: `Auto-created from Enquiry ${enq.id}`,
                }));
            }
            buyerId = buyer.id;
        }
        const order = await this.ordersService.create({
            orderType: dto.orderType ?? OrderType.EXPORT,
            buyerId,
            warehouseId: dto.warehouseId,
            notes: dto.notes ??
                `Converted from Enquiry by ${enq.name} (${enq.country}): ${enq.message}`,
            items: [
                {
                    productId: dto.productId,
                    quantity: dto.quantity,
                    unitPrice: dto.unitPrice ?? 0,
                },
            ],
            shipment: {
                destinationCountry: enq.country,
            },
        }, actor, enq.id);
        enq.status = EnquiryStatus.CONVERTED;
        enq.convertedOrderId = order.id;
        await this.enquiryRepo.save(enq);
        return { enquiry: enq, order };
    }
};
EnquiriesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(EnquiryEntity)),
    __param(1, InjectRepository(ProductEntity)),
    __param(2, InjectRepository(BuyerEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository,
        OrdersService,
        MailService,
        SettingsService,
        AuditService])
], EnquiriesService);
export { EnquiriesService };
//# sourceMappingURL=enquiries.service.js.map
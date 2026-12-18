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
import { randomUUID } from 'node:crypto';
import { DataSource, Repository } from 'typeorm';
import { EnquiryStatus, MovementReferenceType, MovementType, } from '../../common/enums/domain.enums.js';
import { AuditService } from '../audit/audit.service.js';
import { BatchEntity } from '../batches/entities/batch.entity.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsService } from '../settings/settings.service.js';
import { WarehouseEntity } from '../warehouses/entities/warehouse.entity.js';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
let StockService = class StockService {
    movementRepo;
    dataSource;
    auditService;
    settingsService;
    constructor(movementRepo, dataSource, auditService, settingsService) {
        this.movementRepo = movementRepo;
        this.dataSource = dataSource;
        this.auditService = auditService;
        this.settingsService = settingsService;
    }
    async getBalance(productId, warehouseId, batchId, manager) {
        const runner = manager ?? this.dataSource.manager;
        const row = await runner
            .createQueryBuilder(StockMovementEntity, 'sm')
            .select('COALESCE(SUM(sm.quantity_delta), 0)', 'total')
            .where('sm.product_id = :productId', { productId })
            .andWhere('sm.warehouse_id = :warehouseId', { warehouseId })
            .andWhere('sm.batch_id = :batchId', { batchId })
            .getRawOne();
        return Number(row?.total ?? 0);
    }
    async recordMovement(dto, actor, externalManager) {
        const execute = async (manager) => {
            const product = await manager.getRepository(ProductEntity).findOne({
                where: { id: dto.productId },
            });
            if (!product)
                throw new NotFoundException('Product not found');
            const warehouse = await manager.getRepository(WarehouseEntity).findOne({
                where: { id: dto.warehouseId },
            });
            if (!warehouse)
                throw new NotFoundException('Warehouse not found');
            const batch = await manager.getRepository(BatchEntity).findOne({
                where: { id: dto.batchId, productId: dto.productId },
            });
            if (!batch) {
                throw new NotFoundException('Batch not found for the specified product');
            }
            const delta = this.computeSignedDelta(dto.movementType, dto.quantity);
            if (delta === 0) {
                throw new BadRequestException('Quantity delta must be non-zero');
            }
            const lockKey = `${dto.productId}:${dto.warehouseId}:${dto.batchId}`;
            await manager.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [
                lockKey,
            ]);
            const currentBalance = await this.getBalance(dto.productId, dto.warehouseId, dto.batchId, manager);
            const nextBalance = Number((currentBalance + delta).toFixed(3));
            if (nextBalance < 0) {
                throw new BadRequestException(`Insufficient stock for ${product.name} (Batch ${batch.batchNumber}). Available: ${currentBalance}, requested change: ${delta}`);
            }
            const resolvedCost = dto.unitCost !== undefined
                ? String(dto.unitCost)
                : (batch.unitCost ?? product.defaultUnitCost ?? null);
            const movementRepo = manager.getRepository(StockMovementEntity);
            const saved = await movementRepo.save(movementRepo.create({
                productId: dto.productId,
                warehouseId: dto.warehouseId,
                batchId: dto.batchId,
                movementType: dto.movementType,
                quantityDelta: delta.toFixed(3),
                unitCost: resolvedCost,
                referenceType: dto.referenceType ?? MovementReferenceType.MANUAL,
                referenceId: dto.referenceId ?? null,
                reason: dto.reason?.trim() ?? null,
                performedById: actor.id,
            }));
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'STOCK_MOVEMENT',
                entityType: 'STOCK_MOVEMENT',
                entityId: saved.id,
                beforeData: { balance: currentBalance },
                afterData: {
                    productId: dto.productId,
                    warehouseId: dto.warehouseId,
                    batchId: dto.batchId,
                    movementType: dto.movementType,
                    quantityDelta: delta,
                    newBalance: nextBalance,
                },
                reason: dto.reason ?? null,
            }, manager);
            return saved;
        };
        if (externalManager) {
            return execute(externalManager);
        }
        return this.dataSource.transaction(execute);
    }
    async transferStock(dto, actor) {
        if (dto.sourceWarehouseId === dto.destinationWarehouseId) {
            throw new BadRequestException('Source and destination warehouses must be different');
        }
        if (dto.quantity <= 0) {
            throw new BadRequestException('Transfer quantity must be greater than zero');
        }
        return this.dataSource.transaction(async (manager) => {
            const transferGroupId = randomUUID();
            const outMove = await this.recordMovement({
                productId: dto.productId,
                warehouseId: dto.sourceWarehouseId,
                batchId: dto.batchId,
                movementType: MovementType.TRANSFER_OUT,
                quantity: dto.quantity,
                referenceType: MovementReferenceType.TRANSFER,
                referenceId: transferGroupId,
                reason: dto.reason ?? 'Inter-warehouse transfer out',
            }, actor, manager);
            await manager.getRepository(StockMovementEntity).update(outMove.id, {
                transferGroupId,
            });
            const inMove = await this.recordMovement({
                productId: dto.productId,
                warehouseId: dto.destinationWarehouseId,
                batchId: dto.batchId,
                movementType: MovementType.TRANSFER_IN,
                quantity: dto.quantity,
                referenceType: MovementReferenceType.TRANSFER,
                referenceId: transferGroupId,
                reason: dto.reason ?? 'Inter-warehouse transfer in',
            }, actor, manager);
            await manager.getRepository(StockMovementEntity).update(inMove.id, {
                transferGroupId,
            });
            return {
                transferGroupId,
                outMovementId: outMove.id,
                inMovementId: inMove.id,
            };
        });
    }
    computeSignedDelta(type, quantity) {
        if (type === MovementType.INWARD ||
            type === MovementType.RETURN ||
            type === MovementType.TRANSFER_IN) {
            if (quantity <= 0) {
                throw new BadRequestException(`${type} movement requires a positive quantity`);
            }
            return Number(quantity);
        }
        if (type === MovementType.OUTWARD || type === MovementType.TRANSFER_OUT) {
            if (quantity <= 0) {
                throw new BadRequestException(`${type} movement requires a positive quantity`);
            }
            return -Number(quantity);
        }
        return Number(quantity);
    }
    async getLedger(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.movementRepo
            .createQueryBuilder('sm')
            .leftJoinAndSelect('sm.product', 'product')
            .leftJoinAndSelect('sm.warehouse', 'warehouse')
            .leftJoinAndSelect('sm.batch', 'batch')
            .leftJoinAndSelect('sm.performedBy', 'user')
            .orderBy('sm.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.productId) {
            qb.andWhere('sm.productId = :productId', { productId: query.productId });
        }
        if (query.warehouseId) {
            qb.andWhere('sm.warehouseId = :warehouseId', {
                warehouseId: query.warehouseId,
            });
        }
        if (query.batchId) {
            qb.andWhere('sm.batchId = :batchId', { batchId: query.batchId });
        }
        if (query.movementType) {
            qb.andWhere('sm.movementType = :movementType', {
                movementType: query.movementType,
            });
        }
        if (query.fromDate) {
            qb.andWhere('sm.createdAt >= :fromDate', { fromDate: query.fromDate });
        }
        if (query.toDate) {
            qb.andWhere('sm.createdAt <= :toDate', { toDate: query.toDate });
        }
        if (query.search) {
            qb.andWhere('(product.name ILIKE :q OR product.sku ILIKE :q OR batch.batchNumber ILIKE :q OR sm.reason ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return {
            items: items.map((m) => ({
                id: m.id,
                productId: m.productId,
                productName: m.product?.name,
                sku: m.product?.sku,
                unit: m.product?.unit,
                warehouseId: m.warehouseId,
                warehouseName: m.warehouse?.name,
                batchId: m.batchId,
                batchNumber: m.batch?.batchNumber,
                movementType: m.movementType,
                quantityDelta: Number(m.quantityDelta),
                unitCost: m.unitCost !== null ? Number(m.unitCost) : null,
                referenceType: m.referenceType,
                referenceId: m.referenceId,
                transferGroupId: m.transferGroupId,
                reason: m.reason,
                performedBy: m.performedBy
                    ? {
                        id: m.performedBy.id,
                        fullName: m.performedBy.fullName,
                        email: m.performedBy.email,
                    }
                    : null,
                createdAt: m.createdAt,
            })),
            total,
            page,
            limit,
        };
    }
    async getStockSummary() {
        const settings = await this.settingsService.getOrCreate();
        const expiryDays = settings.expiryAlertDays ?? 30;
        const productRows = await this.dataSource.query(`
      SELECT
        p.id AS "productId",
        p.name AS "productName",
        p.sku AS "sku",
        p.hsn_code AS "hsnCode",
        p.unit AS "unit",
        p.reorder_level::float AS "reorderLevel",
        p.default_unit_cost::float AS "defaultUnitCost",
        COALESCE(SUM(sm.quantity_delta), 0)::float AS "currentStock",
        COALESCE(
          SUM(
            sm.quantity_delta * COALESCE(sm.unit_cost, p.default_unit_cost, 0)
          ),
          0
        )::float AS "stockValue"
      FROM products p
      LEFT JOIN stock_movements sm ON sm.product_id = p.id
      WHERE p.deleted_at IS NULL AND p.is_active = true
      GROUP BY p.id
      ORDER BY p.name ASC
    `);
        const batchBreakdown = await this.dataSource.query(`
      SELECT
        p.id AS "productId",
        p.name AS "productName",
        p.unit AS "unit",
        w.id AS "warehouseId",
        w.name AS "warehouseName",
        w.code AS "warehouseCode",
        b.id AS "batchId",
        b.batch_number AS "batchNumber",
        b.origin AS "origin",
        b.packing_date AS "packingDate",
        b.expiry_date AS "expiryDate",
        COALESCE(SUM(sm.quantity_delta), 0)::float AS "quantity"
      FROM stock_movements sm
      INNER JOIN products p ON p.id = sm.product_id
      INNER JOIN warehouses w ON w.id = sm.warehouse_id
      INNER JOIN batches b ON b.id = sm.batch_id
      WHERE p.deleted_at IS NULL AND w.deleted_at IS NULL
      GROUP BY p.id, w.id, b.id
      HAVING COALESCE(SUM(sm.quantity_delta), 0) > 0
      ORDER BY b.expiry_date ASC NULLS LAST, p.name ASC
    `);
        const lowStockAlerts = productRows
            .filter((r) => Number(r.currentStock) <= Number(r.reorderLevel))
            .map((r) => ({
            ...r,
            shortfall: Math.max(0, Number(r.reorderLevel) - Number(r.currentStock)),
        }));
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() + expiryDays);
        const cutoffIso = cutoffDate.toISOString().slice(0, 10);
        const expiringBatches = batchBreakdown.filter((b) => b.expiryDate && String(b.expiryDate).slice(0, 10) <= cutoffIso);
        const totalStockValue = productRows.reduce((sum, r) => sum + Math.max(0, Number(r.stockValue)), 0);
        return {
            totalStockValue: Number(totalStockValue.toFixed(2)),
            currency: settings.defaultCurrency ?? 'INR',
            products: productRows,
            batchBreakdown,
            lowStockAlerts,
            expiringBatches,
        };
    }
    async getDashboard() {
        const summary = await this.getStockSummary();
        const monthlyMovements = await this.dataSource.query(`
      SELECT
        TO_CHAR(DATE_TRUNC('month', sm.created_at), 'YYYY-MM') AS "month",
        COALESCE(SUM(CASE WHEN sm.movement_type IN ('INWARD', 'RETURN', 'TRANSFER_IN') THEN sm.quantity_delta ELSE 0 END), 0)::float AS "inward",
        COALESCE(SUM(CASE WHEN sm.movement_type IN ('OUTWARD', 'TRANSFER_OUT') THEN ABS(sm.quantity_delta) ELSE 0 END), 0)::float AS "outward"
      FROM stock_movements sm
      WHERE sm.created_at >= NOW() - INTERVAL '6 months'
      GROUP BY DATE_TRUNC('month', sm.created_at)
      ORDER BY DATE_TRUNC('month', sm.created_at) ASC
    `);
        const recentMovements = await this.getLedger({ page: 1, limit: 8 });
        const newEnquiriesRow = await this.dataSource.query(`SELECT COUNT(*)::int AS "count" FROM enquiries WHERE status = $1`, [EnquiryStatus.NEW]);
        const recentEnquiries = await this.dataSource.query(`SELECT id, name, company, country, product_name_snapshot AS "productName", quantity, status, created_at AS "createdAt"
       FROM enquiries ORDER BY created_at DESC LIMIT 5`);
        return {
            totalStockValue: summary.totalStockValue,
            currency: summary.currency,
            activeProductsCount: summary.products.length,
            lowStockCount: summary.lowStockAlerts.length,
            expiringBatchesCount: summary.expiringBatches.length,
            newEnquiriesCount: newEnquiriesRow[0]?.count ?? 0,
            stockPerProduct: summary.products.map((p) => ({
                productId: p.productId,
                name: p.productName,
                sku: p.sku,
                unit: p.unit,
                currentStock: p.currentStock,
                reorderLevel: p.reorderLevel,
                stockValue: p.stockValue,
            })),
            lowStockAlerts: summary.lowStockAlerts,
            expiringBatches: summary.expiringBatches,
            monthlyMovements,
            recentMovements: recentMovements.items,
            recentEnquiries,
        };
    }
};
StockService = __decorate([
    Injectable(),
    __param(0, InjectRepository(StockMovementEntity)),
    __metadata("design:paramtypes", [Repository,
        DataSource,
        AuditService,
        SettingsService])
], StockService);
export { StockService };
//# sourceMappingURL=stock.service.js.map
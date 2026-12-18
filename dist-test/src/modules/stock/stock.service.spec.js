import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { MovementType, UserRole } from '../../common/enums/domain.enums.js';
import { StockService } from './stock.service.js';
describe('StockService (Unit)', () => {
    const actor = {
        id: 'user-1',
        email: 'admin@ssjglobal.co.in',
        fullName: 'Admin',
        role: UserRole.ADMIN,
    };
    function createService(mockBalance = 0) {
        const savedMovement = { id: 'move-1' };
        const manager = {
            getRepository: vi.fn((entity) => {
                if (entity.name === 'ProductEntity') {
                    return {
                        findOne: vi.fn().mockResolvedValue({
                            id: 'prod-1',
                            name: 'Food Grade Guar Gum Powder',
                            defaultUnitCost: '1000',
                        }),
                    };
                }
                if (entity.name === 'WarehouseEntity') {
                    return {
                        findOne: vi.fn().mockResolvedValue({
                            id: 'wh-1',
                            name: 'Main Warehouse',
                        }),
                    };
                }
                if (entity.name === 'BatchEntity') {
                    return {
                        findOne: vi.fn().mockResolvedValue({
                            id: 'batch-1',
                            batchNumber: 'B-001',
                            unitCost: '1200',
                        }),
                    };
                }
                return {
                    create: vi.fn((d) => d),
                    save: vi.fn().mockResolvedValue(savedMovement),
                    update: vi.fn(),
                };
            }),
            query: vi.fn().mockResolvedValue([]),
            createQueryBuilder: vi.fn(() => ({
                select: vi.fn().mockReturnThis(),
                where: vi.fn().mockReturnThis(),
                andWhere: vi.fn().mockReturnThis(),
                getRawOne: vi.fn().mockResolvedValue({ total: String(mockBalance) }),
            })),
        };
        const dataSource = {
            transaction: vi.fn(async (cb) => cb(manager)),
            manager,
        };
        const auditService = {
            record: vi.fn().mockResolvedValue({ id: 'audit-1' }),
        };
        const settingsService = {
            getOrCreate: vi.fn().mockResolvedValue({
                expiryAlertDays: 30,
                defaultCurrency: 'INR',
            }),
        };
        const movementRepo = {};
        const service = new StockService(movementRepo, dataSource, auditService, settingsService);
        return { service, manager, auditService };
    }
    it('computes signed deltas correctly for all movement types', () => {
        const { service } = createService();
        expect(service.computeSignedDelta(MovementType.INWARD, 25)).toBe(25);
        expect(service.computeSignedDelta(MovementType.RETURN, 5)).toBe(5);
        expect(service.computeSignedDelta(MovementType.OUTWARD, 10)).toBe(-10);
        expect(service.computeSignedDelta(MovementType.ADJUSTMENT, -3)).toBe(-3);
        expect(service.computeSignedDelta(MovementType.ADJUSTMENT, 4)).toBe(4);
        expect(() => service.computeSignedDelta(MovementType.OUTWARD, -5)).toThrow(BadRequestException);
    });
    it('records inward movement inside a transaction with advisory lock and audit log', async () => {
        const { service, manager, auditService } = createService(10);
        const result = await service.recordMovement({
            productId: 'prod-1',
            warehouseId: 'wh-1',
            batchId: 'batch-1',
            movementType: MovementType.INWARD,
            quantity: 50,
            reason: 'Initial purchase',
        }, actor);
        expect(result).toEqual({ id: 'move-1' });
        expect(manager.query).toHaveBeenCalledWith(expect.stringContaining('pg_advisory_xact_lock'), ['prod-1:wh-1:batch-1']);
        expect(auditService.record).toHaveBeenCalledWith(expect.objectContaining({
            action: 'STOCK_MOVEMENT',
            afterData: expect.objectContaining({
                quantityDelta: 50,
                newBalance: 60,
            }),
        }), manager);
    });
    it('rejects outward movement when balance would go negative', async () => {
        const { service, auditService } = createService(15);
        await expect(service.recordMovement({
            productId: 'prod-1',
            warehouseId: 'wh-1',
            batchId: 'batch-1',
            movementType: MovementType.OUTWARD,
            quantity: 20,
        }, actor)).rejects.toThrow(BadRequestException);
        expect(auditService.record).not.toHaveBeenCalled();
    });
    it('rejects transfer to the same warehouse', async () => {
        const { service } = createService(50);
        await expect(service.transferStock({
            productId: 'prod-1',
            batchId: 'batch-1',
            sourceWarehouseId: 'wh-1',
            destinationWarehouseId: 'wh-1',
            quantity: 10,
        }, actor)).rejects.toThrow(BadRequestException);
    });
});
//# sourceMappingURL=stock.service.spec.js.map
import { DataSource, EntityManager, Repository } from 'typeorm';
import { MovementReferenceType, MovementType } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { SettingsService } from '../settings/settings.service.js';
import { CreateStockMovementDto, CreateStockTransferDto, StockLedgerQueryDto } from './dto/stock.dto.js';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
export declare class StockService {
    private readonly movementRepo;
    private readonly dataSource;
    private readonly auditService;
    private readonly settingsService;
    constructor(movementRepo: Repository<StockMovementEntity>, dataSource: DataSource, auditService: AuditService, settingsService: SettingsService);
    getBalance(productId: string, warehouseId: string, batchId: string, manager?: EntityManager): Promise<number>;
    recordMovement(dto: CreateStockMovementDto, actor: AuthUser, externalManager?: EntityManager): Promise<StockMovementEntity>;
    transferStock(dto: CreateStockTransferDto, actor: AuthUser): Promise<{
        transferGroupId: `${string}-${string}-${string}-${string}-${string}`;
        outMovementId: string;
        inMovementId: string;
    }>;
    computeSignedDelta(type: MovementType, quantity: number): number;
    getLedger(query: StockLedgerQueryDto): Promise<{
        items: {
            id: string;
            productId: string;
            productName: string;
            sku: string;
            unit: import("../../common/enums/domain.enums.js").ProductUnit;
            warehouseId: string;
            warehouseName: string;
            batchId: string;
            batchNumber: string;
            movementType: MovementType;
            quantityDelta: number;
            unitCost: number | null;
            referenceType: MovementReferenceType;
            referenceId: string | null;
            transferGroupId: string | null;
            reason: string | null;
            performedBy: {
                id: string;
                fullName: string;
                email: string;
            } | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    getStockSummary(): Promise<{
        totalStockValue: number;
        currency: string;
        products: any;
        batchBreakdown: any;
        lowStockAlerts: any;
        expiringBatches: any;
    }>;
    getDashboard(): Promise<{
        totalStockValue: number;
        currency: string;
        activeProductsCount: any;
        lowStockCount: any;
        expiringBatchesCount: any;
        newEnquiriesCount: any;
        stockPerProduct: any;
        lowStockAlerts: any;
        expiringBatches: any;
        monthlyMovements: any;
        recentMovements: {
            id: string;
            productId: string;
            productName: string;
            sku: string;
            unit: import("../../common/enums/domain.enums.js").ProductUnit;
            warehouseId: string;
            warehouseName: string;
            batchId: string;
            batchNumber: string;
            movementType: MovementType;
            quantityDelta: number;
            unitCost: number | null;
            referenceType: MovementReferenceType;
            referenceId: string | null;
            transferGroupId: string | null;
            reason: string | null;
            performedBy: {
                id: string;
                fullName: string;
                email: string;
            } | null;
            createdAt: Date;
        }[];
        recentEnquiries: any;
    }>;
}

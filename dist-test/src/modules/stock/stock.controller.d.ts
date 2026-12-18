import type { AuthUser } from '../../common/types/auth-user.type.js';
import { CreateStockMovementDto, CreateStockTransferDto, StockLedgerQueryDto } from './dto/stock.dto.js';
import { StockService } from './stock.service.js';
export declare class StockController {
    private readonly stockService;
    constructor(stockService: StockService);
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
            movementType: import("../../common/enums/domain.enums.js").MovementType;
            quantityDelta: number;
            unitCost: number | null;
            referenceType: import("../../common/enums/domain.enums.js").MovementReferenceType;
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
    getSummary(): Promise<{
        totalStockValue: number;
        currency: string;
        products: any;
        batchBreakdown: any;
        lowStockAlerts: any;
        expiringBatches: any;
    }>;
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
            movementType: import("../../common/enums/domain.enums.js").MovementType;
            quantityDelta: number;
            unitCost: number | null;
            referenceType: import("../../common/enums/domain.enums.js").MovementReferenceType;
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
    recordMovement(dto: CreateStockMovementDto, actor: AuthUser): Promise<import("./entities/stock-movement.entity.js").StockMovementEntity>;
    transfer(dto: CreateStockTransferDto, actor: AuthUser): Promise<{
        transferGroupId: `${string}-${string}-${string}-${string}-${string}`;
        outMovementId: string;
        inMovementId: string;
    }>;
}

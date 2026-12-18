import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { MovementReferenceType, MovementType } from '../../../common/enums/domain.enums.js';
export declare class StockLedgerQueryDto extends PaginationQueryDto {
    productId?: string;
    warehouseId?: string;
    batchId?: string;
    movementType?: MovementType;
    fromDate?: string;
    toDate?: string;
}
export declare class CreateStockMovementDto {
    productId: string;
    warehouseId: string;
    batchId: string;
    movementType: MovementType;
    quantity: number;
    unitCost?: number;
    referenceType?: MovementReferenceType;
    referenceId?: string;
    reason?: string;
}
export declare class CreateStockTransferDto {
    productId: string;
    batchId: string;
    sourceWarehouseId: string;
    destinationWarehouseId: string;
    quantity: number;
    reason?: string;
}

import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
export declare class BatchQueryDto extends PaginationQueryDto {
    productId?: string;
}
export declare class CreateBatchDto {
    productId: string;
    batchNumber: string;
    origin?: string;
    packingDate?: string;
    expiryDate?: string;
    unitCost?: number;
    notes?: string;
}
export declare class UpdateBatchDto {
    origin?: string | null;
    packingDate?: string | null;
    expiryDate?: string | null;
    unitCost?: number | null;
    notes?: string | null;
}

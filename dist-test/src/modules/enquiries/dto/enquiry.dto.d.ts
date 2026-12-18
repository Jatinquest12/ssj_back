import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { EnquiryStatus, OrderType } from '../../../common/enums/domain.enums.js';
export declare class EnquiryQueryDto extends PaginationQueryDto {
    status?: EnquiryStatus;
}
export declare class CreateEnquiryDto {
    name: string;
    company?: string;
    country: string;
    email: string;
    phone?: string;
    productId?: string;
    productName?: string;
    quantity: string;
    message: string;
    website?: string;
}
export declare class UpdateEnquiryDto {
    status?: EnquiryStatus;
    internalNotes?: string;
}
export declare class ConvertEnquiryToOrderDto {
    warehouseId: string;
    productId: string;
    quantity: number;
    unitPrice?: number;
    buyerId?: string;
    orderType?: OrderType;
    notes?: string;
}

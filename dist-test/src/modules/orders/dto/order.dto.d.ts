import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { OrderStatus, OrderType } from '../../../common/enums/domain.enums.js';
export declare class OrderQueryDto extends PaginationQueryDto {
    orderType?: OrderType;
    status?: OrderStatus;
}
export declare class OrderItemInputDto {
    productId: string;
    batchId?: string;
    quantity: number;
    unitPrice?: number;
}
export declare class ShipmentInputDto {
    portOfLoading?: string;
    portOfDischarge?: string;
    destinationCountry?: string;
    containerNumber?: string;
    blNumber?: string;
    eta?: string;
    requiresEicInspection?: boolean;
}
export declare class CreateOrderDto {
    orderType: OrderType;
    supplierId?: string;
    buyerId?: string;
    warehouseId: string;
    currency?: string;
    notes?: string;
    items: OrderItemInputDto[];
    shipment?: ShipmentInputDto;
}
export declare class UpdateOrderDto {
    supplierId?: string | null;
    buyerId?: string | null;
    warehouseId?: string;
    currency?: string;
    notes?: string | null;
    items?: OrderItemInputDto[];
}
export declare class UpdateOrderStatusDto {
    status: OrderStatus;
    overrideCompliance?: boolean;
    overrideReason?: string;
}

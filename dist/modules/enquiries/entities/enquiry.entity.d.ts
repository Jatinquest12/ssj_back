import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import { EnquiryStatus } from '../../../common/enums/domain.enums.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { OrderEntity } from '../../orders/entities/order.entity.js';
export declare class EnquiryEntity extends BaseUuidEntity {
    name: string;
    company: string | null;
    country: string;
    email: string;
    phone: string | null;
    productId: string | null;
    product: Relation<ProductEntity | null>;
    productNameSnapshot: string | null;
    quantity: string;
    message: string;
    status: EnquiryStatus;
    internalNotes: string | null;
    convertedOrderId: string | null;
    convertedOrder: Relation<OrderEntity | null>;
    ipAddress: string | null;
}

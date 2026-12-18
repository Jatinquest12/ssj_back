import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { OrderEntity } from './order.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';
export declare class OrderItemEntity extends BaseUuidEntity {
    orderId: string;
    order: Relation<OrderEntity>;
    productId: string;
    product: Relation<ProductEntity>;
    batchId: string | null;
    batch: Relation<BatchEntity | null>;
    quantity: string;
    unitPrice: string;
    lineTotal: string;
}

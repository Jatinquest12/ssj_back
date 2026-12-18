import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
export declare class BatchEntity extends BaseUuidEntity {
    productId: string;
    product: Relation<ProductEntity>;
    batchNumber: string;
    origin: string | null;
    packingDate: string | null;
    expiryDate: string | null;
    unitCost: string | null;
    notes: string | null;
}

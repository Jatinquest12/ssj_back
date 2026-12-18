import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
export declare class CategoryEntity extends SoftDeleteUuidEntity {
    name: string;
    slug: string;
    description: string | null;
    sortOrder: number;
    products: Relation<ProductEntity[]>;
}

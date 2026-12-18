import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { ProductUnit } from '../../../common/enums/domain.enums.js';
import type { CategoryEntity } from '../../categories/entities/category.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';
export declare class ProductEntity extends SoftDeleteUuidEntity {
    categoryId: string;
    category: Relation<CategoryEntity>;
    name: string;
    slug: string;
    sku: string;
    hsnCode: string;
    unit: ProductUnit;
    gradeVariant: string | null;
    description: string | null;
    specifications: Record<string, string> | null;
    imageUrl: string | null;
    reorderLevel: string;
    defaultUnitCost: string | null;
    isActive: boolean;
    showOnWebsite: boolean;
    batches: Relation<BatchEntity[]>;
}

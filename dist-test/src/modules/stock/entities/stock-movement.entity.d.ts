import type { Relation } from 'typeorm';
import { MovementReferenceType, MovementType } from '../../../common/enums/domain.enums.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { WarehouseEntity } from '../../warehouses/entities/warehouse.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';
export declare class StockMovementEntity {
    id: string;
    productId: string;
    product: Relation<ProductEntity>;
    warehouseId: string;
    warehouse: Relation<WarehouseEntity>;
    batchId: string;
    batch: Relation<BatchEntity>;
    movementType: MovementType;
    quantityDelta: string;
    unitCost: string | null;
    referenceType: MovementReferenceType;
    referenceId: string | null;
    transferGroupId: string | null;
    reason: string | null;
    performedById: string;
    performedBy: Relation<UserEntity>;
    createdAt: Date;
}

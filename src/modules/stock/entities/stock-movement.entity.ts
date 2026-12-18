import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import {
  MovementReferenceType,
  MovementType,
} from '../../../common/enums/domain.enums.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { WarehouseEntity } from '../../warehouses/entities/warehouse.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';

/**
 * Immutable stock ledger. Rows are append-only and never updated or deleted.
 * Current stock is computed as SUM(quantity_delta).
 */
@Entity({ name: 'stock_movements' })
@Index('idx_stock_movements_prod_wh_batch', ['productId', 'warehouseId', 'batchId'])
export class StockMovementEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index('idx_stock_movements_product_id')
  @Column({ name: 'product_id', type: 'uuid' })
  productId: string;

  @ManyToOne('ProductEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity>;

  @Index('idx_stock_movements_warehouse_id')
  @Column({ name: 'warehouse_id', type: 'uuid' })
  warehouseId: string;

  @ManyToOne('WarehouseEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: Relation<WarehouseEntity>;

  @Index('idx_stock_movements_batch_id')
  @Column({ name: 'batch_id', type: 'uuid' })
  batchId: string;

  @ManyToOne('BatchEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'batch_id' })
  batch: Relation<BatchEntity>;

  @Index('idx_stock_movements_type')
  @Column({
    name: 'movement_type',
    type: 'enum',
    enum: MovementType,
  })
  movementType: MovementType;

  @Column({
    name: 'quantity_delta',
    type: 'numeric',
    precision: 14,
    scale: 3,
  })
  quantityDelta: string;

  @Column({
    name: 'unit_cost',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  unitCost: string | null;

  @Column({
    name: 'reference_type',
    type: 'enum',
    enum: MovementReferenceType,
    default: MovementReferenceType.MANUAL,
  })
  referenceType: MovementReferenceType;

  @Column({ name: 'reference_id', type: 'uuid', nullable: true })
  referenceId: string | null;

  @Column({ name: 'transfer_group_id', type: 'uuid', nullable: true })
  transferGroupId: string | null;

  @Column({ name: 'reason', type: 'text', nullable: true })
  reason: string | null;

  @Column({ name: 'performed_by_id', type: 'uuid' })
  performedById: string;

  @ManyToOne('UserEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'performed_by_id' })
  performedBy: Relation<UserEntity>;

  @Index('idx_stock_movements_created_at')
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}

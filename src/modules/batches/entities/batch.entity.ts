import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';

@Entity({ name: 'batches' })
@Index('idx_batches_product_batch_unique', ['productId', 'batchNumber'], {
  unique: true,
})
export class BatchEntity extends BaseUuidEntity {
  @Index('idx_batches_product_id')
  @Column({ name: 'product_id', type: 'uuid' })
  productId: string;

  @ManyToOne('ProductEntity', 'batches', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity>;

  @Column({ name: 'batch_number', type: 'varchar', length: 100 })
  batchNumber: string;

  @Column({ name: 'origin', type: 'varchar', length: 150, nullable: true })
  origin: string | null;

  @Column({ name: 'packing_date', type: 'date', nullable: true })
  packingDate: string | null;

  @Index('idx_batches_expiry_date')
  @Column({ name: 'expiry_date', type: 'date', nullable: true })
  expiryDate: string | null;

  @Column({
    name: 'unit_cost',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  unitCost: string | null;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes: string | null;
}

import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { OrderEntity } from './order.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';

@Entity({ name: 'order_items' })
export class OrderItemEntity extends BaseUuidEntity {
  @Index('idx_order_items_order_id')
  @Column({ name: 'order_id', type: 'uuid' })
  orderId: string;

  @ManyToOne('OrderEntity', 'items', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: Relation<OrderEntity>;

  @Index('idx_order_items_product_id')
  @Column({ name: 'product_id', type: 'uuid' })
  productId: string;

  @ManyToOne('ProductEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity>;

  @Column({ name: 'batch_id', type: 'uuid', nullable: true })
  batchId: string | null;

  @ManyToOne('BatchEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'batch_id' })
  batch: Relation<BatchEntity | null>;

  @Column({ name: 'quantity', type: 'numeric', precision: 14, scale: 3 })
  quantity: string;

  @Column({
    name: 'unit_price',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  unitPrice: string;

  @Column({
    name: 'line_total',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  lineTotal: string;
}

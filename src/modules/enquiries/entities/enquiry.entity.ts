import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import { EnquiryStatus } from '../../../common/enums/domain.enums.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { OrderEntity } from '../../orders/entities/order.entity.js';

@Entity({ name: 'enquiries' })
export class EnquiryEntity extends BaseUuidEntity {
  @Column({ name: 'name', type: 'varchar', length: 150 })
  name: string;

  @Column({ name: 'company', type: 'varchar', length: 200, nullable: true })
  company: string | null;

  @Column({ name: 'country', type: 'varchar', length: 100 })
  country: string;

  @Column({ name: 'email', type: 'varchar', length: 255 })
  email: string;

  @Column({ name: 'phone', type: 'varchar', length: 40, nullable: true })
  phone: string | null;

  @Column({ name: 'product_id', type: 'uuid', nullable: true })
  productId: string | null;

  @ManyToOne('ProductEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity | null>;

  @Column({ name: 'product_name_snapshot', type: 'varchar', length: 200, nullable: true })
  productNameSnapshot: string | null;

  @Column({ name: 'quantity', type: 'varchar', length: 100 })
  quantity: string;

  @Column({ name: 'message', type: 'text' })
  message: string;

  @Index('idx_enquiries_status')
  @Column({
    name: 'status',
    type: 'enum',
    enum: EnquiryStatus,
    default: EnquiryStatus.NEW,
  })
  status: EnquiryStatus;

  @Column({ name: 'internal_notes', type: 'text', nullable: true })
  internalNotes: string | null;

  @Column({ name: 'converted_order_id', type: 'uuid', nullable: true })
  convertedOrderId: string | null;

  @ManyToOne('OrderEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'converted_order_id' })
  convertedOrder: Relation<OrderEntity | null>;

  @Column({ name: 'ip_address', type: 'varchar', length: 64, nullable: true })
  ipAddress: string | null;
}

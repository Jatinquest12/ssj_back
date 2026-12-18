import { Column, Entity, Index, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { OrderEntity } from '../../orders/entities/order.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';

@Entity({ name: 'shipments' })
export class ShipmentEntity extends SoftDeleteUuidEntity {
  @Index('idx_shipments_order_id_unique', { unique: true })
  @Column({ name: 'order_id', type: 'uuid' })
  orderId: string;

  @OneToOne('OrderEntity', 'shipment', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: Relation<OrderEntity>;

  @Column({ name: 'port_of_loading', type: 'varchar', length: 120, nullable: true })
  portOfLoading: string | null;

  @Column({ name: 'port_of_discharge', type: 'varchar', length: 120, nullable: true })
  portOfDischarge: string | null;

  @Column({ name: 'destination_country', type: 'varchar', length: 100, nullable: true })
  destinationCountry: string | null;

  @Column({ name: 'container_number', type: 'varchar', length: 64, nullable: true })
  containerNumber: string | null;

  @Column({ name: 'bl_number', type: 'varchar', length: 80, nullable: true })
  blNumber: string | null;

  @Column({ name: 'eta', type: 'date', nullable: true })
  eta: string | null;

  @Column({ name: 'shipped_at', type: 'timestamptz', nullable: true })
  shippedAt: Date | null;

  @Column({ name: 'delivered_at', type: 'timestamptz', nullable: true })
  deliveredAt: Date | null;

  @Column({ name: 'requires_eic_inspection', type: 'boolean', default: false })
  requiresEicInspection: boolean;

  @Column({ name: 'stock_deducted', type: 'boolean', default: false })
  stockDeducted: boolean;

  @Column({ name: 'stock_received', type: 'boolean', default: false })
  stockReceived: boolean;

  @Column({ name: 'override_reason', type: 'text', nullable: true })
  overrideReason: string | null;

  @Column({ name: 'override_by_id', type: 'uuid', nullable: true })
  overrideById: string | null;

  @ManyToOne('UserEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'override_by_id' })
  overrideBy: Relation<UserEntity | null>;
}

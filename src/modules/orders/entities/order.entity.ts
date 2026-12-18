import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { OrderStatus, OrderType } from '../../../common/enums/domain.enums.js';
import type { SupplierEntity } from '../../suppliers/entities/supplier.entity.js';
import type { BuyerEntity } from '../../buyers/entities/buyer.entity.js';
import type { WarehouseEntity } from '../../warehouses/entities/warehouse.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';
import type { OrderItemEntity } from './order-item.entity.js';
import type { ShipmentEntity } from '../../shipments/entities/shipment.entity.js';

@Entity({ name: 'orders' })
export class OrderEntity extends SoftDeleteUuidEntity {
  @Index('idx_orders_order_number_unique', { unique: true })
  @Column({ name: 'order_number', type: 'varchar', length: 50 })
  orderNumber: string;

  @Index('idx_orders_order_type')
  @Column({ name: 'order_type', type: 'enum', enum: OrderType })
  orderType: OrderType;

  @Index('idx_orders_status')
  @Column({
    name: 'status',
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.ENQUIRY,
  })
  status: OrderStatus;

  @Column({ name: 'supplier_id', type: 'uuid', nullable: true })
  supplierId: string | null;

  @ManyToOne('SupplierEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'supplier_id' })
  supplier: Relation<SupplierEntity | null>;

  @Column({ name: 'buyer_id', type: 'uuid', nullable: true })
  buyerId: string | null;

  @ManyToOne('BuyerEntity', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'buyer_id' })
  buyer: Relation<BuyerEntity | null>;

  @Column({ name: 'enquiry_id', type: 'uuid', nullable: true })
  enquiryId: string | null;

  @Column({ name: 'warehouse_id', type: 'uuid' })
  warehouseId: string;

  @ManyToOne('WarehouseEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: Relation<WarehouseEntity>;

  @Column({ name: 'currency', type: 'varchar', length: 10, default: 'INR' })
  currency: string;

  @Column({
    name: 'total_value',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  totalValue: string;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes: string | null;

  @Column({ name: 'created_by_id', type: 'uuid' })
  createdById: string;

  @ManyToOne('UserEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'created_by_id' })
  createdBy: Relation<UserEntity>;

  @OneToMany('OrderItemEntity', 'order', { cascade: true })
  items: Relation<OrderItemEntity[]>;

  @OneToOne('ShipmentEntity', 'order')
  shipment: Relation<ShipmentEntity | null>;
}

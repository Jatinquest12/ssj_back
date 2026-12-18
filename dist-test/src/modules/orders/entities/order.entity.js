var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, OneToOne, } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { OrderStatus, OrderType } from '../../../common/enums/domain.enums.js';
let OrderEntity = class OrderEntity extends SoftDeleteUuidEntity {
    orderNumber;
    orderType;
    status;
    supplierId;
    supplier;
    buyerId;
    buyer;
    enquiryId;
    warehouseId;
    warehouse;
    currency;
    totalValue;
    notes;
    createdById;
    createdBy;
    items;
    shipment;
};
__decorate([
    Index('idx_orders_order_number_unique', { unique: true }),
    Column({ name: 'order_number', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], OrderEntity.prototype, "orderNumber", void 0);
__decorate([
    Index('idx_orders_order_type'),
    Column({ name: 'order_type', type: 'enum', enum: OrderType }),
    __metadata("design:type", String)
], OrderEntity.prototype, "orderType", void 0);
__decorate([
    Index('idx_orders_status'),
    Column({
        name: 'status',
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.ENQUIRY,
    }),
    __metadata("design:type", String)
], OrderEntity.prototype, "status", void 0);
__decorate([
    Column({ name: 'supplier_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "supplierId", void 0);
__decorate([
    ManyToOne('SupplierEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'supplier_id' }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "supplier", void 0);
__decorate([
    Column({ name: 'buyer_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "buyerId", void 0);
__decorate([
    ManyToOne('BuyerEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'buyer_id' }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "buyer", void 0);
__decorate([
    Column({ name: 'enquiry_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "enquiryId", void 0);
__decorate([
    Column({ name: 'warehouse_id', type: 'uuid' }),
    __metadata("design:type", String)
], OrderEntity.prototype, "warehouseId", void 0);
__decorate([
    ManyToOne('WarehouseEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'warehouse_id' }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "warehouse", void 0);
__decorate([
    Column({ name: 'currency', type: 'varchar', length: 10, default: 'INR' }),
    __metadata("design:type", String)
], OrderEntity.prototype, "currency", void 0);
__decorate([
    Column({
        name: 'total_value',
        type: 'numeric',
        precision: 14,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", String)
], OrderEntity.prototype, "totalValue", void 0);
__decorate([
    Column({ name: 'notes', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "notes", void 0);
__decorate([
    Column({ name: 'created_by_id', type: 'uuid' }),
    __metadata("design:type", String)
], OrderEntity.prototype, "createdById", void 0);
__decorate([
    ManyToOne('UserEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'created_by_id' }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "createdBy", void 0);
__decorate([
    OneToMany('OrderItemEntity', 'order', { cascade: true }),
    __metadata("design:type", Object)
], OrderEntity.prototype, "items", void 0);
__decorate([
    OneToOne('ShipmentEntity', 'order'),
    __metadata("design:type", Object)
], OrderEntity.prototype, "shipment", void 0);
OrderEntity = __decorate([
    Entity({ name: 'orders' })
], OrderEntity);
export { OrderEntity };
//# sourceMappingURL=order.entity.js.map
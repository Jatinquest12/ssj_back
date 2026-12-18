var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
let OrderItemEntity = class OrderItemEntity extends BaseUuidEntity {
    orderId;
    order;
    productId;
    product;
    batchId;
    batch;
    quantity;
    unitPrice;
    lineTotal;
};
__decorate([
    Index('idx_order_items_order_id'),
    Column({ name: 'order_id', type: 'uuid' }),
    __metadata("design:type", String)
], OrderItemEntity.prototype, "orderId", void 0);
__decorate([
    ManyToOne('OrderEntity', 'items', { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'order_id' }),
    __metadata("design:type", Object)
], OrderItemEntity.prototype, "order", void 0);
__decorate([
    Index('idx_order_items_product_id'),
    Column({ name: 'product_id', type: 'uuid' }),
    __metadata("design:type", String)
], OrderItemEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], OrderItemEntity.prototype, "product", void 0);
__decorate([
    Column({ name: 'batch_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrderItemEntity.prototype, "batchId", void 0);
__decorate([
    ManyToOne('BatchEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'batch_id' }),
    __metadata("design:type", Object)
], OrderItemEntity.prototype, "batch", void 0);
__decorate([
    Column({ name: 'quantity', type: 'numeric', precision: 14, scale: 3 }),
    __metadata("design:type", String)
], OrderItemEntity.prototype, "quantity", void 0);
__decorate([
    Column({
        name: 'unit_price',
        type: 'numeric',
        precision: 14,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", String)
], OrderItemEntity.prototype, "unitPrice", void 0);
__decorate([
    Column({
        name: 'line_total',
        type: 'numeric',
        precision: 14,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", String)
], OrderItemEntity.prototype, "lineTotal", void 0);
OrderItemEntity = __decorate([
    Entity({ name: 'order_items' })
], OrderItemEntity);
export { OrderItemEntity };
//# sourceMappingURL=order-item.entity.js.map
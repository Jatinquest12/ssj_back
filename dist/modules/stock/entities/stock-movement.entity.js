var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, } from 'typeorm';
import { MovementReferenceType, MovementType, } from '../../../common/enums/domain.enums.js';
let StockMovementEntity = class StockMovementEntity {
    id;
    productId;
    product;
    warehouseId;
    warehouse;
    batchId;
    batch;
    movementType;
    quantityDelta;
    unitCost;
    referenceType;
    referenceId;
    transferGroupId;
    reason;
    performedById;
    performedBy;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "id", void 0);
__decorate([
    Index('idx_stock_movements_product_id'),
    Column({ name: 'product_id', type: 'uuid' }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "product", void 0);
__decorate([
    Index('idx_stock_movements_warehouse_id'),
    Column({ name: 'warehouse_id', type: 'uuid' }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "warehouseId", void 0);
__decorate([
    ManyToOne('WarehouseEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'warehouse_id' }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "warehouse", void 0);
__decorate([
    Index('idx_stock_movements_batch_id'),
    Column({ name: 'batch_id', type: 'uuid' }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "batchId", void 0);
__decorate([
    ManyToOne('BatchEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'batch_id' }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "batch", void 0);
__decorate([
    Index('idx_stock_movements_type'),
    Column({
        name: 'movement_type',
        type: 'enum',
        enum: MovementType,
    }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "movementType", void 0);
__decorate([
    Column({
        name: 'quantity_delta',
        type: 'numeric',
        precision: 14,
        scale: 3,
    }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "quantityDelta", void 0);
__decorate([
    Column({
        name: 'unit_cost',
        type: 'numeric',
        precision: 14,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "unitCost", void 0);
__decorate([
    Column({
        name: 'reference_type',
        type: 'enum',
        enum: MovementReferenceType,
        default: MovementReferenceType.MANUAL,
    }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "referenceType", void 0);
__decorate([
    Column({ name: 'reference_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "referenceId", void 0);
__decorate([
    Column({ name: 'transfer_group_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "transferGroupId", void 0);
__decorate([
    Column({ name: 'reason', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "reason", void 0);
__decorate([
    Column({ name: 'performed_by_id', type: 'uuid' }),
    __metadata("design:type", String)
], StockMovementEntity.prototype, "performedById", void 0);
__decorate([
    ManyToOne('UserEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'performed_by_id' }),
    __metadata("design:type", Object)
], StockMovementEntity.prototype, "performedBy", void 0);
__decorate([
    Index('idx_stock_movements_created_at'),
    CreateDateColumn({ name: 'created_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], StockMovementEntity.prototype, "createdAt", void 0);
StockMovementEntity = __decorate([
    Entity({ name: 'stock_movements' }),
    Index('idx_stock_movements_prod_wh_batch', ['productId', 'warehouseId', 'batchId'])
], StockMovementEntity);
export { StockMovementEntity };
//# sourceMappingURL=stock-movement.entity.js.map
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
let BatchEntity = class BatchEntity extends BaseUuidEntity {
    productId;
    product;
    batchNumber;
    origin;
    packingDate;
    expiryDate;
    unitCost;
    notes;
};
__decorate([
    Index('idx_batches_product_id'),
    Column({ name: 'product_id', type: 'uuid' }),
    __metadata("design:type", String)
], BatchEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', 'batches', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "product", void 0);
__decorate([
    Column({ name: 'batch_number', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], BatchEntity.prototype, "batchNumber", void 0);
__decorate([
    Column({ name: 'origin', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "origin", void 0);
__decorate([
    Column({ name: 'packing_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "packingDate", void 0);
__decorate([
    Index('idx_batches_expiry_date'),
    Column({ name: 'expiry_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "expiryDate", void 0);
__decorate([
    Column({
        name: 'unit_cost',
        type: 'numeric',
        precision: 14,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "unitCost", void 0);
__decorate([
    Column({ name: 'notes', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], BatchEntity.prototype, "notes", void 0);
BatchEntity = __decorate([
    Entity({ name: 'batches' }),
    Index('idx_batches_product_batch_unique', ['productId', 'batchNumber'], {
        unique: true,
    })
], BatchEntity);
export { BatchEntity };
//# sourceMappingURL=batch.entity.js.map
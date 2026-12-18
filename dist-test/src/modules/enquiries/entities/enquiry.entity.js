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
import { EnquiryStatus } from '../../../common/enums/domain.enums.js';
let EnquiryEntity = class EnquiryEntity extends BaseUuidEntity {
    name;
    company;
    country;
    email;
    phone;
    productId;
    product;
    productNameSnapshot;
    quantity;
    message;
    status;
    internalNotes;
    convertedOrderId;
    convertedOrder;
    ipAddress;
};
__decorate([
    Column({ name: 'name', type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "name", void 0);
__decorate([
    Column({ name: 'company', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "company", void 0);
__decorate([
    Column({ name: 'country', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "country", void 0);
__decorate([
    Column({ name: 'email', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "email", void 0);
__decorate([
    Column({ name: 'phone', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "phone", void 0);
__decorate([
    Column({ name: 'product_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "product", void 0);
__decorate([
    Column({ name: 'product_name_snapshot', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "productNameSnapshot", void 0);
__decorate([
    Column({ name: 'quantity', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "quantity", void 0);
__decorate([
    Column({ name: 'message', type: 'text' }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "message", void 0);
__decorate([
    Index('idx_enquiries_status'),
    Column({
        name: 'status',
        type: 'enum',
        enum: EnquiryStatus,
        default: EnquiryStatus.NEW,
    }),
    __metadata("design:type", String)
], EnquiryEntity.prototype, "status", void 0);
__decorate([
    Column({ name: 'internal_notes', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "internalNotes", void 0);
__decorate([
    Column({ name: 'converted_order_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "convertedOrderId", void 0);
__decorate([
    ManyToOne('OrderEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'converted_order_id' }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "convertedOrder", void 0);
__decorate([
    Column({ name: 'ip_address', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnquiryEntity.prototype, "ipAddress", void 0);
EnquiryEntity = __decorate([
    Entity({ name: 'enquiries' })
], EnquiryEntity);
export { EnquiryEntity };
//# sourceMappingURL=enquiry.entity.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
let ShipmentEntity = class ShipmentEntity extends SoftDeleteUuidEntity {
    orderId;
    order;
    portOfLoading;
    portOfDischarge;
    destinationCountry;
    containerNumber;
    blNumber;
    eta;
    shippedAt;
    deliveredAt;
    requiresEicInspection;
    stockDeducted;
    stockReceived;
    overrideReason;
    overrideById;
    overrideBy;
};
__decorate([
    Index('idx_shipments_order_id_unique', { unique: true }),
    Column({ name: 'order_id', type: 'uuid' }),
    __metadata("design:type", String)
], ShipmentEntity.prototype, "orderId", void 0);
__decorate([
    OneToOne('OrderEntity', 'shipment', { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'order_id' }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "order", void 0);
__decorate([
    Column({ name: 'port_of_loading', type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "portOfLoading", void 0);
__decorate([
    Column({ name: 'port_of_discharge', type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "portOfDischarge", void 0);
__decorate([
    Column({ name: 'destination_country', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "destinationCountry", void 0);
__decorate([
    Column({ name: 'container_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "containerNumber", void 0);
__decorate([
    Column({ name: 'bl_number', type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "blNumber", void 0);
__decorate([
    Column({ name: 'eta', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "eta", void 0);
__decorate([
    Column({ name: 'shipped_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "shippedAt", void 0);
__decorate([
    Column({ name: 'delivered_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "deliveredAt", void 0);
__decorate([
    Column({ name: 'requires_eic_inspection', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ShipmentEntity.prototype, "requiresEicInspection", void 0);
__decorate([
    Column({ name: 'stock_deducted', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ShipmentEntity.prototype, "stockDeducted", void 0);
__decorate([
    Column({ name: 'stock_received', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ShipmentEntity.prototype, "stockReceived", void 0);
__decorate([
    Column({ name: 'override_reason', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "overrideReason", void 0);
__decorate([
    Column({ name: 'override_by_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "overrideById", void 0);
__decorate([
    ManyToOne('UserEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'override_by_id' }),
    __metadata("design:type", Object)
], ShipmentEntity.prototype, "overrideBy", void 0);
ShipmentEntity = __decorate([
    Entity({ name: 'shipments' })
], ShipmentEntity);
export { ShipmentEntity };
//# sourceMappingURL=shipment.entity.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
let WarehouseEntity = class WarehouseEntity extends SoftDeleteUuidEntity {
    name;
    code;
    address;
    city;
    state;
    country;
    isActive;
};
__decorate([
    Column({ name: 'name', type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], WarehouseEntity.prototype, "name", void 0);
__decorate([
    Index('idx_warehouses_code_unique', { unique: true }),
    Column({ name: 'code', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], WarehouseEntity.prototype, "code", void 0);
__decorate([
    Column({ name: 'address', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WarehouseEntity.prototype, "address", void 0);
__decorate([
    Column({ name: 'city', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], WarehouseEntity.prototype, "city", void 0);
__decorate([
    Column({ name: 'state', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], WarehouseEntity.prototype, "state", void 0);
__decorate([
    Column({ name: 'country', type: 'varchar', length: 100, default: 'India' }),
    __metadata("design:type", String)
], WarehouseEntity.prototype, "country", void 0);
__decorate([
    Column({ name: 'is_active', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], WarehouseEntity.prototype, "isActive", void 0);
WarehouseEntity = __decorate([
    Entity({ name: 'warehouses' })
], WarehouseEntity);
export { WarehouseEntity };
//# sourceMappingURL=warehouse.entity.js.map
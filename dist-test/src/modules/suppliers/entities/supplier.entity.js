var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
let SupplierEntity = class SupplierEntity extends SoftDeleteUuidEntity {
    companyName;
    contactPerson;
    email;
    phone;
    country;
    address;
    taxId;
    notes;
    isActive;
};
__decorate([
    Column({ name: 'company_name', type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], SupplierEntity.prototype, "companyName", void 0);
__decorate([
    Column({ name: 'contact_person', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "contactPerson", void 0);
__decorate([
    Column({ name: 'email', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "email", void 0);
__decorate([
    Column({ name: 'phone', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "phone", void 0);
__decorate([
    Column({ name: 'country', type: 'varchar', length: 100, default: 'India' }),
    __metadata("design:type", String)
], SupplierEntity.prototype, "country", void 0);
__decorate([
    Column({ name: 'address', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "address", void 0);
__decorate([
    Column({ name: 'tax_id', type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "taxId", void 0);
__decorate([
    Column({ name: 'notes', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SupplierEntity.prototype, "notes", void 0);
__decorate([
    Column({ name: 'is_active', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SupplierEntity.prototype, "isActive", void 0);
SupplierEntity = __decorate([
    Entity({ name: 'suppliers' })
], SupplierEntity);
export { SupplierEntity };
//# sourceMappingURL=supplier.entity.js.map
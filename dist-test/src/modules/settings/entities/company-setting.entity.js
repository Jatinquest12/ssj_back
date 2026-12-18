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
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
let CompanySettingEntity = class CompanySettingEntity extends BaseUuidEntity {
    companyName;
    domain;
    iecNumber;
    gstNumber;
    address;
    phone;
    whatsappNumber;
    email;
    lowStockDefaultThreshold;
    expiryAlertDays;
    defaultCurrency;
};
__decorate([
    Column({ name: 'company_name', type: 'varchar', length: 200, default: 'SSJ GLOBAL LLP' }),
    __metadata("design:type", String)
], CompanySettingEntity.prototype, "companyName", void 0);
__decorate([
    Column({ name: 'domain', type: 'varchar', length: 150, default: 'ssjglobal.co.in' }),
    __metadata("design:type", String)
], CompanySettingEntity.prototype, "domain", void 0);
__decorate([
    Column({ name: 'iec_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "iecNumber", void 0);
__decorate([
    Column({ name: 'gst_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "gstNumber", void 0);
__decorate([
    Column({ name: 'address', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "address", void 0);
__decorate([
    Column({ name: 'phone', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "phone", void 0);
__decorate([
    Column({ name: 'whatsapp_number', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "whatsappNumber", void 0);
__decorate([
    Column({ name: 'email', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], CompanySettingEntity.prototype, "email", void 0);
__decorate([
    Column({ name: 'low_stock_default_threshold', type: 'int', default: 100 }),
    __metadata("design:type", Number)
], CompanySettingEntity.prototype, "lowStockDefaultThreshold", void 0);
__decorate([
    Column({ name: 'expiry_alert_days', type: 'int', default: 30 }),
    __metadata("design:type", Number)
], CompanySettingEntity.prototype, "expiryAlertDays", void 0);
__decorate([
    Column({ name: 'default_currency', type: 'varchar', length: 10, default: 'INR' }),
    __metadata("design:type", String)
], CompanySettingEntity.prototype, "defaultCurrency", void 0);
CompanySettingEntity = __decorate([
    Entity({ name: 'company_settings' })
], CompanySettingEntity);
export { CompanySettingEntity };
//# sourceMappingURL=company-setting.entity.js.map
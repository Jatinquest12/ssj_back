var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
export class UpdateSettingsDto {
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
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "companyName", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "domain", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "iecNumber", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "gstNumber", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "address", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "phone", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "whatsappNumber", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsEmail(),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "email", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], UpdateSettingsDto.prototype, "lowStockDefaultThreshold", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(365),
    __metadata("design:type", Number)
], UpdateSettingsDto.prototype, "expiryAlertDays", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "defaultCurrency", void 0);
//# sourceMappingURL=settings.dto.js.map
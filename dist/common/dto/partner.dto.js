var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
export class CreatePartnerDto {
    companyName;
    contactPerson;
    email;
    phone;
    country;
    address;
    taxId;
    notes;
    isActive = true;
}
__decorate([
    ApiProperty({ example: 'Rajasthan Agro Mills Pvt Ltd' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "companyName", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "contactPerson", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsEmail(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "email", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "phone", void 0);
__decorate([
    ApiProperty({ example: 'India' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "country", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "address", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "taxId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePartnerDto.prototype, "notes", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreatePartnerDto.prototype, "isActive", void 0);
export class UpdatePartnerDto {
    companyName;
    contactPerson;
    email;
    phone;
    country;
    address;
    taxId;
    notes;
    isActive;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], UpdatePartnerDto.prototype, "companyName", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "contactPerson", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsEmail(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "email", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "phone", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdatePartnerDto.prototype, "country", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "address", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "taxId", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdatePartnerDto.prototype, "notes", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdatePartnerDto.prototype, "isActive", void 0);
//# sourceMappingURL=partner.dto.js.map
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
import { Type } from 'class-transformer';
import { IsEmail, IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min, MinLength, } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { EnquiryStatus, OrderType } from '../../../common/enums/domain.enums.js';
export class EnquiryQueryDto extends PaginationQueryDto {
    status;
}
__decorate([
    ApiPropertyOptional({ enum: EnquiryStatus }),
    IsOptional(),
    IsEnum(EnquiryStatus),
    __metadata("design:type", String)
], EnquiryQueryDto.prototype, "status", void 0);
export class CreateEnquiryDto {
    name;
    company;
    country;
    email;
    phone;
    productId;
    productName;
    quantity;
    message;
    website;
}
__decorate([
    ApiProperty({ example: 'Elena Rostova' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ example: 'EuroFoods GmbH' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "company", void 0);
__decorate([
    ApiProperty({ example: 'Germany' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "country", void 0);
__decorate([
    ApiProperty({ example: 'procurement@eurofoods.example' }),
    IsEmail(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "email", void 0);
__decorate([
    ApiPropertyOptional({ example: '+49 30 123456' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "phone", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "productId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "productName", void 0);
__decorate([
    ApiProperty({ example: '20 MT' }),
    IsString(),
    MinLength(1),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "quantity", void 0);
__decorate([
    ApiProperty({ example: 'Please share CIF Hamburg quote and COA.' }),
    IsString(),
    MinLength(5),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "message", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Honeypot anti-spam field; must remain empty' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateEnquiryDto.prototype, "website", void 0);
export class UpdateEnquiryDto {
    status;
    internalNotes;
}
__decorate([
    ApiPropertyOptional({ enum: EnquiryStatus }),
    IsOptional(),
    IsEnum(EnquiryStatus),
    __metadata("design:type", String)
], UpdateEnquiryDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateEnquiryDto.prototype, "internalNotes", void 0);
export class ConvertEnquiryToOrderDto {
    warehouseId;
    productId;
    quantity;
    unitPrice = 0;
    buyerId;
    orderType = OrderType.EXPORT;
    notes;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], ConvertEnquiryToOrderDto.prototype, "warehouseId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], ConvertEnquiryToOrderDto.prototype, "productId", void 0);
__decorate([
    ApiProperty(),
    Type(() => Number),
    IsNumber(),
    Min(0.001),
    __metadata("design:type", Number)
], ConvertEnquiryToOrderDto.prototype, "quantity", void 0);
__decorate([
    ApiPropertyOptional({ default: 0 }),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], ConvertEnquiryToOrderDto.prototype, "unitPrice", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ConvertEnquiryToOrderDto.prototype, "buyerId", void 0);
__decorate([
    ApiPropertyOptional({ enum: OrderType, default: OrderType.EXPORT }),
    IsOptional(),
    IsEnum(OrderType),
    __metadata("design:type", String)
], ConvertEnquiryToOrderDto.prototype, "orderType", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ConvertEnquiryToOrderDto.prototype, "notes", void 0);
//# sourceMappingURL=enquiry.dto.js.map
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
import { IsArray, IsBoolean, IsEnum, IsNumber, IsObject, IsOptional, IsString, IsUUID, Min, MinLength, ValidateNested, } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { ProductUnit } from '../../../common/enums/domain.enums.js';
export class ProductQueryDto extends PaginationQueryDto {
    categoryId;
    isActive;
    showOnWebsite;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ProductQueryDto.prototype, "categoryId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Boolean),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ProductQueryDto.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Boolean),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ProductQueryDto.prototype, "showOnWebsite", void 0);
export class CreateProductDto {
    categoryId;
    name;
    slug;
    sku;
    hsnCode;
    unit;
    gradeVariant;
    description;
    specifications;
    imageUrl;
    reorderLevel = 0;
    defaultUnitCost;
    isActive = true;
    showOnWebsite = true;
    requiredDocumentTypeIds;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "categoryId", void 0);
__decorate([
    ApiProperty({ example: 'Cumin Seeds (Jeera)' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreateProductDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ example: 'cumin-seeds-jeera' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "slug", void 0);
__decorate([
    ApiProperty({ example: 'SSJ-SPC-006' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreateProductDto.prototype, "sku", void 0);
__decorate([
    ApiProperty({ example: '09093129' }),
    IsString(),
    MinLength(4),
    __metadata("design:type", String)
], CreateProductDto.prototype, "hsnCode", void 0);
__decorate([
    ApiProperty({ enum: ProductUnit, default: ProductUnit.KG }),
    IsEnum(ProductUnit),
    __metadata("design:type", String)
], CreateProductDto.prototype, "unit", void 0);
__decorate([
    ApiPropertyOptional({ example: '99% Singapore Quality' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "gradeVariant", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ type: 'object', additionalProperties: { type: 'string' } }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "specifications", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "imageUrl", void 0);
__decorate([
    ApiPropertyOptional({ default: 0 }),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "reorderLevel", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "defaultUnitCost", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateProductDto.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateProductDto.prototype, "showOnWebsite", void 0);
__decorate([
    ApiPropertyOptional({ type: [String], description: 'Compliance document type IDs' }),
    IsOptional(),
    IsArray(),
    IsUUID('4', { each: true }),
    __metadata("design:type", Array)
], CreateProductDto.prototype, "requiredDocumentTypeIds", void 0);
export class UpdateProductDto {
    categoryId;
    name;
    slug;
    sku;
    hsnCode;
    unit;
    gradeVariant;
    description;
    specifications;
    imageUrl;
    reorderLevel;
    defaultUnitCost;
    isActive;
    showOnWebsite;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "categoryId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "slug", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "sku", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "hsnCode", void 0);
__decorate([
    ApiPropertyOptional({ enum: ProductUnit }),
    IsOptional(),
    IsEnum(ProductUnit),
    __metadata("design:type", String)
], UpdateProductDto.prototype, "unit", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateProductDto.prototype, "gradeVariant", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateProductDto.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], UpdateProductDto.prototype, "specifications", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateProductDto.prototype, "imageUrl", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], UpdateProductDto.prototype, "reorderLevel", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Object)
], UpdateProductDto.prototype, "defaultUnitCost", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateProductDto.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateProductDto.prototype, "showOnWebsite", void 0);
export class RequiredDocRuleDto {
    documentTypeId;
    isMandatory = true;
    conditionRule;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], RequiredDocRuleDto.prototype, "documentTypeId", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], RequiredDocRuleDto.prototype, "isMandatory", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], RequiredDocRuleDto.prototype, "conditionRule", void 0);
export class SetRequiredDocumentsDto {
    rules;
}
__decorate([
    ApiProperty({ type: [RequiredDocRuleDto] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => RequiredDocRuleDto),
    __metadata("design:type", Array)
], SetRequiredDocumentsDto.prototype, "rules", void 0);
//# sourceMappingURL=product.dto.js.map
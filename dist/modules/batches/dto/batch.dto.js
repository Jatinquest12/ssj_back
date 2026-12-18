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
import { IsDateString, IsNumber, IsOptional, IsString, IsUUID, Min, MinLength, } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
export class BatchQueryDto extends PaginationQueryDto {
    productId;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], BatchQueryDto.prototype, "productId", void 0);
export class CreateBatchDto {
    productId;
    batchNumber;
    origin;
    packingDate;
    expiryDate;
    unitCost;
    notes;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "productId", void 0);
__decorate([
    ApiProperty({ example: 'BATCH-GGP-2026-01' }),
    IsString(),
    MinLength(2),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "batchNumber", void 0);
__decorate([
    ApiPropertyOptional({ example: 'Jodhpur, Rajasthan, India' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "origin", void 0);
__decorate([
    ApiPropertyOptional({ example: '2026-12-01' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "packingDate", void 0);
__decorate([
    ApiPropertyOptional({ example: '2027-12-01' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "expiryDate", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateBatchDto.prototype, "unitCost", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateBatchDto.prototype, "notes", void 0);
export class UpdateBatchDto {
    origin;
    packingDate;
    expiryDate;
    unitCost;
    notes;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateBatchDto.prototype, "origin", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", Object)
], UpdateBatchDto.prototype, "packingDate", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", Object)
], UpdateBatchDto.prototype, "expiryDate", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Object)
], UpdateBatchDto.prototype, "unitCost", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateBatchDto.prototype, "notes", void 0);
//# sourceMappingURL=batch.dto.js.map
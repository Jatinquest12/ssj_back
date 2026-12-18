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
import { IsDateString, IsEnum, IsNumber, IsOptional, IsString, IsUUID, NotEquals, ValidateIf, } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { MovementReferenceType, MovementType, } from '../../../common/enums/domain.enums.js';
export class StockLedgerQueryDto extends PaginationQueryDto {
    productId;
    warehouseId;
    batchId;
    movementType;
    fromDate;
    toDate;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "productId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "warehouseId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "batchId", void 0);
__decorate([
    ApiPropertyOptional({ enum: MovementType }),
    IsOptional(),
    IsEnum(MovementType),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "movementType", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "fromDate", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], StockLedgerQueryDto.prototype, "toDate", void 0);
export class CreateStockMovementDto {
    productId;
    warehouseId;
    batchId;
    movementType;
    quantity;
    unitCost;
    referenceType = MovementReferenceType.MANUAL;
    referenceId;
    reason;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "productId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "warehouseId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "batchId", void 0);
__decorate([
    ApiProperty({
        enum: [
            MovementType.INWARD,
            MovementType.OUTWARD,
            MovementType.ADJUSTMENT,
            MovementType.RETURN,
        ],
    }),
    IsEnum(MovementType),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "movementType", void 0);
__decorate([
    ApiProperty({
        description: 'Positive quantity for INWARD/OUTWARD/RETURN; signed non-zero delta for ADJUSTMENT',
    }),
    Type(() => Number),
    IsNumber(),
    NotEquals(0),
    __metadata("design:type", Number)
], CreateStockMovementDto.prototype, "quantity", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    __metadata("design:type", Number)
], CreateStockMovementDto.prototype, "unitCost", void 0);
__decorate([
    ApiPropertyOptional({
        enum: MovementReferenceType,
        default: MovementReferenceType.MANUAL,
    }),
    IsOptional(),
    IsEnum(MovementReferenceType),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "referenceType", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "referenceId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateStockMovementDto.prototype, "reason", void 0);
export class CreateStockTransferDto {
    productId;
    batchId;
    sourceWarehouseId;
    destinationWarehouseId;
    quantity;
    reason;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockTransferDto.prototype, "productId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockTransferDto.prototype, "batchId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockTransferDto.prototype, "sourceWarehouseId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStockTransferDto.prototype, "destinationWarehouseId", void 0);
__decorate([
    ApiProperty(),
    Type(() => Number),
    IsNumber(),
    ValidateIf((o) => o.quantity !== undefined),
    __metadata("design:type", Number)
], CreateStockTransferDto.prototype, "quantity", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateStockTransferDto.prototype, "reason", void 0);
//# sourceMappingURL=stock.dto.js.map
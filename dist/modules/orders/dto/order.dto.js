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
import { ArrayMinSize, IsArray, IsBoolean, IsDateString, IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min, ValidateNested, } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { OrderStatus, OrderType } from '../../../common/enums/domain.enums.js';
export class OrderQueryDto extends PaginationQueryDto {
    orderType;
    status;
}
__decorate([
    ApiPropertyOptional({ enum: OrderType }),
    IsOptional(),
    IsEnum(OrderType),
    __metadata("design:type", String)
], OrderQueryDto.prototype, "orderType", void 0);
__decorate([
    ApiPropertyOptional({ enum: OrderStatus }),
    IsOptional(),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], OrderQueryDto.prototype, "status", void 0);
export class OrderItemInputDto {
    productId;
    batchId;
    quantity;
    unitPrice = 0;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], OrderItemInputDto.prototype, "productId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], OrderItemInputDto.prototype, "batchId", void 0);
__decorate([
    ApiProperty(),
    Type(() => Number),
    IsNumber(),
    Min(0.001),
    __metadata("design:type", Number)
], OrderItemInputDto.prototype, "quantity", void 0);
__decorate([
    ApiPropertyOptional({ default: 0 }),
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], OrderItemInputDto.prototype, "unitPrice", void 0);
export class ShipmentInputDto {
    portOfLoading;
    portOfDischarge;
    destinationCountry;
    containerNumber;
    blNumber;
    eta;
    requiresEicInspection;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "portOfLoading", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "portOfDischarge", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "destinationCountry", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "containerNumber", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "blNumber", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], ShipmentInputDto.prototype, "eta", void 0);
__decorate([
    ApiPropertyOptional({ default: false }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ShipmentInputDto.prototype, "requiresEicInspection", void 0);
export class CreateOrderDto {
    orderType;
    supplierId;
    buyerId;
    warehouseId;
    currency = 'INR';
    notes;
    items;
    shipment;
}
__decorate([
    ApiProperty({ enum: OrderType }),
    IsEnum(OrderType),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "orderType", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "supplierId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "buyerId", void 0);
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "warehouseId", void 0);
__decorate([
    ApiPropertyOptional({ default: 'INR' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "currency", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "notes", void 0);
__decorate([
    ApiProperty({ type: [OrderItemInputDto] }),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => OrderItemInputDto),
    __metadata("design:type", Array)
], CreateOrderDto.prototype, "items", void 0);
__decorate([
    ApiPropertyOptional({ type: ShipmentInputDto }),
    IsOptional(),
    ValidateNested(),
    Type(() => ShipmentInputDto),
    __metadata("design:type", ShipmentInputDto)
], CreateOrderDto.prototype, "shipment", void 0);
export class UpdateOrderDto {
    supplierId;
    buyerId;
    warehouseId;
    currency;
    notes;
    items;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], UpdateOrderDto.prototype, "supplierId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], UpdateOrderDto.prototype, "buyerId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UpdateOrderDto.prototype, "warehouseId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateOrderDto.prototype, "currency", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateOrderDto.prototype, "notes", void 0);
__decorate([
    ApiPropertyOptional({ type: [OrderItemInputDto] }),
    IsOptional(),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => OrderItemInputDto),
    __metadata("design:type", Array)
], UpdateOrderDto.prototype, "items", void 0);
export class UpdateOrderStatusDto {
    status;
    overrideCompliance = false;
    overrideReason;
}
__decorate([
    ApiProperty({ enum: OrderStatus }),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ default: false }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateOrderStatusDto.prototype, "overrideCompliance", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "overrideReason", void 0);
//# sourceMappingURL=order.dto.js.map
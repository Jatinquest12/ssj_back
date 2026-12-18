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
import { IsDateString, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
export class DocumentQueryDto extends PaginationQueryDto {
    productId;
    shipmentId;
    documentTypeId;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], DocumentQueryDto.prototype, "productId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], DocumentQueryDto.prototype, "shipmentId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], DocumentQueryDto.prototype, "documentTypeId", void 0);
export class UploadComplianceDocumentDto {
    documentTypeId;
    productId;
    shipmentId;
    documentNumber;
    issuedDate;
    expiryDate;
    notes;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "documentTypeId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "productId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "shipmentId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "documentNumber", void 0);
__decorate([
    ApiPropertyOptional({ example: '2026-12-01' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "issuedDate", void 0);
__decorate([
    ApiPropertyOptional({ example: '2027-12-01' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "expiryDate", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UploadComplianceDocumentDto.prototype, "notes", void 0);
//# sourceMappingURL=document.dto.js.map
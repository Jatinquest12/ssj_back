var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
let ComplianceDocumentEntity = class ComplianceDocumentEntity extends SoftDeleteUuidEntity {
    documentTypeId;
    documentType;
    productId;
    product;
    shipmentId;
    shipment;
    documentNumber;
    filePath;
    originalFilename;
    mimeType;
    fileSize;
    issuedDate;
    expiryDate;
    uploadedById;
    uploadedBy;
    notes;
};
__decorate([
    Index('idx_compliance_docs_type_id'),
    Column({ name: 'document_type_id', type: 'uuid' }),
    __metadata("design:type", String)
], ComplianceDocumentEntity.prototype, "documentTypeId", void 0);
__decorate([
    ManyToOne('ComplianceDocumentTypeEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'document_type_id' }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "documentType", void 0);
__decorate([
    Index('idx_compliance_docs_product_id'),
    Column({ name: 'product_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', { nullable: true, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "product", void 0);
__decorate([
    Index('idx_compliance_docs_shipment_id'),
    Column({ name: 'shipment_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "shipmentId", void 0);
__decorate([
    ManyToOne('ShipmentEntity', { nullable: true, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'shipment_id' }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "shipment", void 0);
__decorate([
    Column({ name: 'document_number', type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "documentNumber", void 0);
__decorate([
    Column({ name: 'file_path', type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], ComplianceDocumentEntity.prototype, "filePath", void 0);
__decorate([
    Column({ name: 'original_filename', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ComplianceDocumentEntity.prototype, "originalFilename", void 0);
__decorate([
    Column({ name: 'mime_type', type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], ComplianceDocumentEntity.prototype, "mimeType", void 0);
__decorate([
    Column({ name: 'file_size', type: 'int' }),
    __metadata("design:type", Number)
], ComplianceDocumentEntity.prototype, "fileSize", void 0);
__decorate([
    Column({ name: 'issued_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "issuedDate", void 0);
__decorate([
    Index('idx_compliance_docs_expiry_date'),
    Column({ name: 'expiry_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "expiryDate", void 0);
__decorate([
    Column({ name: 'uploaded_by_id', type: 'uuid' }),
    __metadata("design:type", String)
], ComplianceDocumentEntity.prototype, "uploadedById", void 0);
__decorate([
    ManyToOne('UserEntity', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'uploaded_by_id' }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "uploadedBy", void 0);
__decorate([
    Column({ name: 'notes', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentEntity.prototype, "notes", void 0);
ComplianceDocumentEntity = __decorate([
    Entity({ name: 'compliance_documents' })
], ComplianceDocumentEntity);
export { ComplianceDocumentEntity };
//# sourceMappingURL=compliance-document.entity.js.map
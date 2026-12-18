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
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
let ProductRequiredDocumentEntity = class ProductRequiredDocumentEntity extends BaseUuidEntity {
    productId;
    product;
    documentTypeId;
    documentType;
    isMandatory;
    conditionRule;
};
__decorate([
    Column({ name: 'product_id', type: 'uuid' }),
    __metadata("design:type", String)
], ProductRequiredDocumentEntity.prototype, "productId", void 0);
__decorate([
    ManyToOne('ProductEntity', { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'product_id' }),
    __metadata("design:type", Object)
], ProductRequiredDocumentEntity.prototype, "product", void 0);
__decorate([
    Column({ name: 'document_type_id', type: 'uuid' }),
    __metadata("design:type", String)
], ProductRequiredDocumentEntity.prototype, "documentTypeId", void 0);
__decorate([
    ManyToOne('ComplianceDocumentTypeEntity', { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'document_type_id' }),
    __metadata("design:type", Object)
], ProductRequiredDocumentEntity.prototype, "documentType", void 0);
__decorate([
    Column({ name: 'is_mandatory', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ProductRequiredDocumentEntity.prototype, "isMandatory", void 0);
__decorate([
    Column({ name: 'condition_rule', type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ProductRequiredDocumentEntity.prototype, "conditionRule", void 0);
ProductRequiredDocumentEntity = __decorate([
    Entity({ name: 'product_required_documents' }),
    Index('idx_prod_req_docs_unique', ['productId', 'documentTypeId'], {
        unique: true,
    })
], ProductRequiredDocumentEntity);
export { ProductRequiredDocumentEntity };
//# sourceMappingURL=product-required-document.entity.js.map
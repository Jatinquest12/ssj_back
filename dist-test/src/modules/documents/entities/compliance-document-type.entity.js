var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import { ComplianceScope } from '../../../common/enums/domain.enums.js';
let ComplianceDocumentTypeEntity = class ComplianceDocumentTypeEntity extends BaseUuidEntity {
    code;
    name;
    scope;
    description;
};
__decorate([
    Index('idx_compliance_doc_types_code_unique', { unique: true }),
    Column({ name: 'code', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], ComplianceDocumentTypeEntity.prototype, "code", void 0);
__decorate([
    Column({ name: 'name', type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], ComplianceDocumentTypeEntity.prototype, "name", void 0);
__decorate([
    Column({
        name: 'scope',
        type: 'enum',
        enum: ComplianceScope,
        default: ComplianceScope.PRODUCT,
    }),
    __metadata("design:type", String)
], ComplianceDocumentTypeEntity.prototype, "scope", void 0);
__decorate([
    Column({ name: 'description', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ComplianceDocumentTypeEntity.prototype, "description", void 0);
ComplianceDocumentTypeEntity = __decorate([
    Entity({ name: 'compliance_document_types' })
], ComplianceDocumentTypeEntity);
export { ComplianceDocumentTypeEntity };
//# sourceMappingURL=compliance-document-type.entity.js.map
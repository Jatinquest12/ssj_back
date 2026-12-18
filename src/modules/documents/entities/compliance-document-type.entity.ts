import { Column, Entity, Index } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import { ComplianceScope } from '../../../common/enums/domain.enums.js';

@Entity({ name: 'compliance_document_types' })
export class ComplianceDocumentTypeEntity extends BaseUuidEntity {
  @Index('idx_compliance_doc_types_code_unique', { unique: true })
  @Column({ name: 'code', type: 'varchar', length: 64 })
  code: string;

  @Column({ name: 'name', type: 'varchar', length: 160 })
  name: string;

  @Column({
    name: 'scope',
    type: 'enum',
    enum: ComplianceScope,
    default: ComplianceScope.PRODUCT,
  })
  scope: ComplianceScope;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string | null;
}

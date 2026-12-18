import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { ComplianceDocumentTypeEntity } from './compliance-document-type.entity.js';

@Entity({ name: 'product_required_documents' })
@Index('idx_prod_req_docs_unique', ['productId', 'documentTypeId'], {
  unique: true,
})
export class ProductRequiredDocumentEntity extends BaseUuidEntity {
  @Column({ name: 'product_id', type: 'uuid' })
  productId: string;

  @ManyToOne('ProductEntity', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity>;

  @Column({ name: 'document_type_id', type: 'uuid' })
  documentTypeId: string;

  @ManyToOne('ComplianceDocumentTypeEntity', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'document_type_id' })
  documentType: Relation<ComplianceDocumentTypeEntity>;

  @Column({ name: 'is_mandatory', type: 'boolean', default: true })
  isMandatory: boolean;

  @Column({ name: 'condition_rule', type: 'jsonb', nullable: true })
  conditionRule: {
    minConsignmentValueInr?: number;
    orBuyerInspectionRequired?: boolean;
  } | null;
}

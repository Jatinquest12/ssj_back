import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { ComplianceDocumentTypeEntity } from './compliance-document-type.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { ShipmentEntity } from '../../shipments/entities/shipment.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';

@Entity({ name: 'compliance_documents' })
export class ComplianceDocumentEntity extends SoftDeleteUuidEntity {
  @Index('idx_compliance_docs_type_id')
  @Column({ name: 'document_type_id', type: 'uuid' })
  documentTypeId: string;

  @ManyToOne('ComplianceDocumentTypeEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'document_type_id' })
  documentType: Relation<ComplianceDocumentTypeEntity>;

  @Index('idx_compliance_docs_product_id')
  @Column({ name: 'product_id', type: 'uuid', nullable: true })
  productId: string | null;

  @ManyToOne('ProductEntity', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: Relation<ProductEntity | null>;

  @Index('idx_compliance_docs_shipment_id')
  @Column({ name: 'shipment_id', type: 'uuid', nullable: true })
  shipmentId: string | null;

  @ManyToOne('ShipmentEntity', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'shipment_id' })
  shipment: Relation<ShipmentEntity | null>;

  @Column({ name: 'document_number', type: 'varchar', length: 120, nullable: true })
  documentNumber: string | null;

  @Column({ name: 'file_path', type: 'varchar', length: 500 })
  filePath: string;

  @Column({ name: 'original_filename', type: 'varchar', length: 255 })
  originalFilename: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 120 })
  mimeType: string;

  @Column({ name: 'file_size', type: 'int' })
  fileSize: number;

  @Column({ name: 'issued_date', type: 'date', nullable: true })
  issuedDate: string | null;

  @Index('idx_compliance_docs_expiry_date')
  @Column({ name: 'expiry_date', type: 'date', nullable: true })
  expiryDate: string | null;

  @Column({ name: 'uploaded_by_id', type: 'uuid' })
  uploadedById: string;

  @ManyToOne('UserEntity', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'uploaded_by_id' })
  uploadedBy: Relation<UserEntity>;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes: string | null;
}

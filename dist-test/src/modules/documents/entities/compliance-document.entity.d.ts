import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { ComplianceDocumentTypeEntity } from './compliance-document-type.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { ShipmentEntity } from '../../shipments/entities/shipment.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';
export declare class ComplianceDocumentEntity extends SoftDeleteUuidEntity {
    documentTypeId: string;
    documentType: Relation<ComplianceDocumentTypeEntity>;
    productId: string | null;
    product: Relation<ProductEntity | null>;
    shipmentId: string | null;
    shipment: Relation<ShipmentEntity | null>;
    documentNumber: string | null;
    filePath: string;
    originalFilename: string;
    mimeType: string;
    fileSize: number;
    issuedDate: string | null;
    expiryDate: string | null;
    uploadedById: string;
    uploadedBy: Relation<UserEntity>;
    notes: string | null;
}

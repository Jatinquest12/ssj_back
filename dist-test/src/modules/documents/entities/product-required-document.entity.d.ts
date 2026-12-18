import type { Relation } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';
import type { ComplianceDocumentTypeEntity } from './compliance-document-type.entity.js';
export declare class ProductRequiredDocumentEntity extends BaseUuidEntity {
    productId: string;
    product: Relation<ProductEntity>;
    documentTypeId: string;
    documentType: Relation<ComplianceDocumentTypeEntity>;
    isMandatory: boolean;
    conditionRule: {
        minConsignmentValueInr?: number;
        orBuyerInspectionRequired?: boolean;
    } | null;
}

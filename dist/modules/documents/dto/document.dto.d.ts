import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
export declare class DocumentQueryDto extends PaginationQueryDto {
    productId?: string;
    shipmentId?: string;
    documentTypeId?: string;
}
export declare class UploadComplianceDocumentDto {
    documentTypeId: string;
    productId?: string;
    shipmentId?: string;
    documentNumber?: string;
    issuedDate?: string;
    expiryDate?: string;
    notes?: string;
}

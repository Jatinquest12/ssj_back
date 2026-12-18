import type { AuthUser } from '../../common/types/auth-user.type.js';
import { DocumentsService } from './documents.service.js';
import { DocumentQueryDto, UploadComplianceDocumentDto } from './dto/document.dto.js';
export declare class DocumentsController {
    private readonly documentsService;
    constructor(documentsService: DocumentsService);
    findTypes(): Promise<import("./entities/compliance-document-type.entity.js").ComplianceDocumentTypeEntity[]>;
    findAll(query: DocumentQueryDto): Promise<{
        items: {
            publicUrl: string;
            uploadedBy: {
                id: string;
                fullName: string;
            } | null;
            documentTypeId: string;
            documentType: import("typeorm").Relation<import("./entities/compliance-document-type.entity.js").ComplianceDocumentTypeEntity>;
            productId: string | null;
            product: import("typeorm").Relation<import("../products/entities/product.entity.js").ProductEntity | null>;
            shipmentId: string | null;
            shipment: import("typeorm").Relation<import("../shipments/entities/shipment.entity.js").ShipmentEntity | null>;
            documentNumber: string | null;
            filePath: string;
            originalFilename: string;
            mimeType: string;
            fileSize: number;
            issuedDate: string | null;
            expiryDate: string | null;
            uploadedById: string;
            notes: string | null;
            deletedAt: Date | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    upload(dto: UploadComplianceDocumentDto, file: Express.Multer.File, actor: AuthUser): Promise<{
        publicUrl: string;
        documentTypeId: string;
        documentType: import("typeorm").Relation<import("./entities/compliance-document-type.entity.js").ComplianceDocumentTypeEntity>;
        productId: string | null;
        product: import("typeorm").Relation<import("../products/entities/product.entity.js").ProductEntity | null>;
        shipmentId: string | null;
        shipment: import("typeorm").Relation<import("../shipments/entities/shipment.entity.js").ShipmentEntity | null>;
        documentNumber: string | null;
        filePath: string;
        originalFilename: string;
        mimeType: string;
        fileSize: number;
        issuedDate: string | null;
        expiryDate: string | null;
        uploadedById: string;
        uploadedBy: import("typeorm").Relation<import("../users/entities/user.entity.js").UserEntity>;
        notes: string | null;
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string, actor: AuthUser): Promise<{
        deleted: boolean;
    }>;
}

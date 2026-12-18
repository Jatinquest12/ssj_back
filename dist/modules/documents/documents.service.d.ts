import { EntityManager, Repository } from 'typeorm';
import { ComplianceScope } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { ShipmentEntity } from '../shipments/entities/shipment.entity.js';
import { UploadsService } from '../uploads/uploads.service.js';
import { DocumentQueryDto, UploadComplianceDocumentDto } from './dto/document.dto.js';
import { ComplianceDocumentEntity } from './entities/compliance-document.entity.js';
import { ComplianceDocumentTypeEntity } from './entities/compliance-document-type.entity.js';
import { ProductRequiredDocumentEntity } from './entities/product-required-document.entity.js';
export interface MissingComplianceDoc {
    productId: string;
    productName: string;
    documentTypeId: string;
    documentCode: string;
    documentName: string;
    scope: ComplianceScope;
    reason: string;
}
export declare class DocumentsService {
    private readonly docRepo;
    private readonly docTypeRepo;
    private readonly reqDocRepo;
    private readonly uploadsService;
    private readonly auditService;
    constructor(docRepo: Repository<ComplianceDocumentEntity>, docTypeRepo: Repository<ComplianceDocumentTypeEntity>, reqDocRepo: Repository<ProductRequiredDocumentEntity>, uploadsService: UploadsService, auditService: AuditService);
    findTypes(): Promise<ComplianceDocumentTypeEntity[]>;
    findAll(query: DocumentQueryDto): Promise<{
        items: {
            publicUrl: string;
            uploadedBy: {
                id: string;
                fullName: string;
            } | null;
            documentTypeId: string;
            documentType: import("typeorm").Relation<ComplianceDocumentTypeEntity>;
            productId: string | null;
            product: import("typeorm").Relation<import("../products/entities/product.entity.js").ProductEntity | null>;
            shipmentId: string | null;
            shipment: import("typeorm").Relation<ShipmentEntity | null>;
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
    uploadDocument(dto: UploadComplianceDocumentDto, file: Express.Multer.File, actor: AuthUser): Promise<{
        publicUrl: string;
        documentTypeId: string;
        documentType: import("typeorm").Relation<ComplianceDocumentTypeEntity>;
        productId: string | null;
        product: import("typeorm").Relation<import("../products/entities/product.entity.js").ProductEntity | null>;
        shipmentId: string | null;
        shipment: import("typeorm").Relation<ShipmentEntity | null>;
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
    validateShipmentCompliance(order: OrderEntity, shipment: ShipmentEntity, manager?: EntityManager): Promise<{
        isCompliant: boolean;
        missingDocuments: MissingComplianceDoc[];
    }>;
}

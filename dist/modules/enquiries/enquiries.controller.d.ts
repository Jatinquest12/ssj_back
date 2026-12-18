import type { Request } from 'express';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { ConvertEnquiryToOrderDto, CreateEnquiryDto, EnquiryQueryDto, UpdateEnquiryDto } from './dto/enquiry.dto.js';
import { EnquiriesService } from './enquiries.service.js';
export declare class EnquiriesController {
    private readonly enquiriesService;
    constructor(enquiriesService: EnquiriesService);
    submitPublic(dto: CreateEnquiryDto, req: Request): Promise<{
        accepted: boolean;
        id: null;
        message: string;
    } | {
        accepted: boolean;
        id: string;
        message: string;
    }>;
    findAll(query: EnquiryQueryDto): Promise<{
        items: import("./entities/enquiry.entity.js").EnquiryEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    update(id: string, dto: UpdateEnquiryDto, actor: AuthUser): Promise<import("./entities/enquiry.entity.js").EnquiryEntity>;
    convertToOrder(id: string, dto: ConvertEnquiryToOrderDto, actor: AuthUser): Promise<{
        enquiry: import("./entities/enquiry.entity.js").EnquiryEntity;
        order: {
            totalValue: number;
            items: {
                quantity: number;
                unitPrice: number;
                lineTotal: number;
                orderId: string;
                order: import("typeorm").Relation<import("../orders/entities/order.entity.js").OrderEntity>;
                productId: string;
                product: import("typeorm").Relation<import("../products/entities/product.entity.js").ProductEntity>;
                batchId: string | null;
                batch: import("typeorm").Relation<import("../batches/entities/batch.entity.js").BatchEntity | null>;
                id: string;
                createdAt: Date;
                updatedAt: Date;
            }[];
            compliance: {
                isCompliant: boolean;
                missingDocuments: import("../documents/documents.service.js").MissingComplianceDoc[];
            };
            orderNumber: string;
            orderType: import("../../common/enums/domain.enums.js").OrderType;
            status: import("../../common/enums/domain.enums.js").OrderStatus;
            supplierId: string | null;
            supplier: import("typeorm").Relation<import("../suppliers/entities/supplier.entity.js").SupplierEntity | null>;
            buyerId: string | null;
            buyer: import("typeorm").Relation<import("../buyers/entities/buyer.entity.js").BuyerEntity | null>;
            enquiryId: string | null;
            warehouseId: string;
            warehouse: import("typeorm").Relation<import("../warehouses/entities/warehouse.entity.js").WarehouseEntity>;
            currency: string;
            notes: string | null;
            createdById: string;
            createdBy: import("typeorm").Relation<import("../users/entities/user.entity.js").UserEntity>;
            shipment: import("typeorm").Relation<import("../shipments/entities/shipment.entity.js").ShipmentEntity | null>;
            deletedAt: Date | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}

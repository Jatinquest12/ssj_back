import { Repository } from 'typeorm';
import { OrderType } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { BuyerEntity } from '../buyers/entities/buyer.entity.js';
import { MailService } from '../mail/mail.service.js';
import { OrdersService } from '../orders/orders.service.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsService } from '../settings/settings.service.js';
import { ConvertEnquiryToOrderDto, CreateEnquiryDto, EnquiryQueryDto, UpdateEnquiryDto } from './dto/enquiry.dto.js';
import { EnquiryEntity } from './entities/enquiry.entity.js';
export declare class EnquiriesService {
    private readonly enquiryRepo;
    private readonly productRepo;
    private readonly buyerRepo;
    private readonly ordersService;
    private readonly mailService;
    private readonly settingsService;
    private readonly auditService;
    constructor(enquiryRepo: Repository<EnquiryEntity>, productRepo: Repository<ProductEntity>, buyerRepo: Repository<BuyerEntity>, ordersService: OrdersService, mailService: MailService, settingsService: SettingsService, auditService: AuditService);
    submitPublic(dto: CreateEnquiryDto, ipAddress?: string): Promise<{
        accepted: boolean;
        id: null;
        message: string;
    } | {
        accepted: boolean;
        id: string;
        message: string;
    }>;
    findAll(query: EnquiryQueryDto): Promise<{
        items: EnquiryEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    update(id: string, dto: UpdateEnquiryDto, actor: AuthUser): Promise<EnquiryEntity>;
    convertToOrder(id: string, dto: ConvertEnquiryToOrderDto, actor: AuthUser): Promise<{
        enquiry: EnquiryEntity;
        order: {
            totalValue: number;
            items: {
                quantity: number;
                unitPrice: number;
                lineTotal: number;
                orderId: string;
                order: import("typeorm").Relation<import("../orders/entities/order.entity.js").OrderEntity>;
                productId: string;
                product: import("typeorm").Relation<ProductEntity>;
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
            orderType: OrderType;
            status: import("../../common/enums/domain.enums.js").OrderStatus;
            supplierId: string | null;
            supplier: import("typeorm").Relation<import("../suppliers/entities/supplier.entity.js").SupplierEntity | null>;
            buyerId: string | null;
            buyer: import("typeorm").Relation<BuyerEntity | null>;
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

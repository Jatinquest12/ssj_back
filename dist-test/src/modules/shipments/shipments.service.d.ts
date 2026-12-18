import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { DocumentsService } from '../documents/documents.service.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { UpdateShipmentDto } from './dto/shipment.dto.js';
import { ShipmentEntity } from './entities/shipment.entity.js';
export declare class ShipmentsService {
    private readonly shipmentRepo;
    private readonly orderRepo;
    private readonly documentsService;
    constructor(shipmentRepo: Repository<ShipmentEntity>, orderRepo: Repository<OrderEntity>, documentsService: DocumentsService);
    findAll(query: PaginationQueryDto): Promise<{
        items: ShipmentEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<{
        compliance: {
            isCompliant: boolean;
            missingDocuments: import("../documents/documents.service.js").MissingComplianceDoc[];
        };
        orderId: string;
        order: import("typeorm").Relation<OrderEntity>;
        portOfLoading: string | null;
        portOfDischarge: string | null;
        destinationCountry: string | null;
        containerNumber: string | null;
        blNumber: string | null;
        eta: string | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        requiresEicInspection: boolean;
        stockDeducted: boolean;
        stockReceived: boolean;
        overrideReason: string | null;
        overrideById: string | null;
        overrideBy: import("typeorm").Relation<import("../users/entities/user.entity.js").UserEntity | null>;
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateShipmentDto): Promise<{
        compliance: {
            isCompliant: boolean;
            missingDocuments: import("../documents/documents.service.js").MissingComplianceDoc[];
        };
        orderId: string;
        order: import("typeorm").Relation<OrderEntity>;
        portOfLoading: string | null;
        portOfDischarge: string | null;
        destinationCountry: string | null;
        containerNumber: string | null;
        blNumber: string | null;
        eta: string | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        requiresEicInspection: boolean;
        stockDeducted: boolean;
        stockReceived: boolean;
        overrideReason: string | null;
        overrideById: string | null;
        overrideBy: import("typeorm").Relation<import("../users/entities/user.entity.js").UserEntity | null>;
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

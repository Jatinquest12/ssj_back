import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { BuyersService } from './buyers.service.js';
export declare class BuyersController {
    private readonly buyersService;
    constructor(buyersService: BuyersService);
    findAll(query: PaginationQueryDto): Promise<{
        items: import("./entities/buyer.entity.js").BuyerEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<{
        linkedOrders: import("../orders/entities/order.entity.js").OrderEntity[];
        companyName: string;
        contactPerson: string | null;
        email: string | null;
        phone: string | null;
        country: string;
        address: string | null;
        taxId: string | null;
        notes: string | null;
        isActive: boolean;
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreatePartnerDto): Promise<import("./entities/buyer.entity.js").BuyerEntity>;
    update(id: string, dto: UpdatePartnerDto): Promise<import("./entities/buyer.entity.js").BuyerEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import type { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { BuyerEntity } from './entities/buyer.entity.js';
export declare class BuyersService {
    private readonly buyerRepo;
    private readonly orderRepo;
    constructor(buyerRepo: Repository<BuyerEntity>, orderRepo: Repository<OrderEntity>);
    findAll(query: PaginationQueryDto): Promise<{
        items: BuyerEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<{
        linkedOrders: OrderEntity[];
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
    create(dto: CreatePartnerDto): Promise<BuyerEntity>;
    update(id: string, dto: UpdatePartnerDto): Promise<BuyerEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

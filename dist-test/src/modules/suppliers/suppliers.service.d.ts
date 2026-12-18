import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import type { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { SupplierEntity } from './entities/supplier.entity.js';
export declare class SuppliersService {
    private readonly supplierRepo;
    private readonly orderRepo;
    constructor(supplierRepo: Repository<SupplierEntity>, orderRepo: Repository<OrderEntity>);
    findAll(query: PaginationQueryDto): Promise<{
        items: SupplierEntity[];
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
    create(dto: CreatePartnerDto): Promise<SupplierEntity>;
    update(id: string, dto: UpdatePartnerDto): Promise<SupplierEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { SuppliersService } from './suppliers.service.js';
export declare class SuppliersController {
    private readonly suppliersService;
    constructor(suppliersService: SuppliersService);
    findAll(query: PaginationQueryDto): Promise<{
        items: import("./entities/supplier.entity.js").SupplierEntity[];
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
    create(dto: CreatePartnerDto): Promise<import("./entities/supplier.entity.js").SupplierEntity>;
    update(id: string, dto: UpdatePartnerDto): Promise<import("./entities/supplier.entity.js").SupplierEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

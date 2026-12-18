import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
export declare class SupplierEntity extends SoftDeleteUuidEntity {
    companyName: string;
    contactPerson: string | null;
    email: string | null;
    phone: string | null;
    country: string;
    address: string | null;
    taxId: string | null;
    notes: string | null;
    isActive: boolean;
}

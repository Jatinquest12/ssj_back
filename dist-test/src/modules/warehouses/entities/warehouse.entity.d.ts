import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
export declare class WarehouseEntity extends SoftDeleteUuidEntity {
    name: string;
    code: string;
    address: string | null;
    city: string | null;
    state: string | null;
    country: string;
    isActive: boolean;
}

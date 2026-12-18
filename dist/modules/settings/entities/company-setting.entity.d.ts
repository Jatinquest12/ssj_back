import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
export declare class CompanySettingEntity extends BaseUuidEntity {
    companyName: string;
    domain: string;
    iecNumber: string | null;
    gstNumber: string | null;
    address: string | null;
    phone: string | null;
    whatsappNumber: string | null;
    email: string | null;
    lowStockDefaultThreshold: number;
    expiryAlertDays: number;
    defaultCurrency: string;
}

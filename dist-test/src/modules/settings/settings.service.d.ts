import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { UpdateSettingsDto } from './dto/settings.dto.js';
import { CompanySettingEntity } from './entities/company-setting.entity.js';
export declare class SettingsService {
    private readonly settingsRepo;
    private readonly auditService;
    constructor(settingsRepo: Repository<CompanySettingEntity>, auditService: AuditService);
    getOrCreate(): Promise<CompanySettingEntity>;
    getPublicSettings(): Promise<{
        companyName: string;
        domain: string;
        iecNumber: string | null;
        gstNumber: string | null;
        address: string | null;
        phone: string | null;
        whatsappNumber: string | null;
        email: string | null;
    }>;
    update(dto: UpdateSettingsDto, actor: AuthUser): Promise<CompanySettingEntity>;
}

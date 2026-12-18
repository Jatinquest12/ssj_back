import type { AuthUser } from '../../common/types/auth-user.type.js';
import { UpdateSettingsDto } from './dto/settings.dto.js';
import { SettingsService } from './settings.service.js';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    getPublic(): Promise<{
        companyName: string;
        domain: string;
        iecNumber: string | null;
        gstNumber: string | null;
        address: string | null;
        phone: string | null;
        whatsappNumber: string | null;
        email: string | null;
    }>;
    getAdmin(): Promise<import("./entities/company-setting.entity.js").CompanySettingEntity>;
    update(dto: UpdateSettingsDto, actor: AuthUser): Promise<import("./entities/company-setting.entity.js").CompanySettingEntity>;
}

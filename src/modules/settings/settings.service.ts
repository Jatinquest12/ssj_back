import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { UpdateSettingsDto } from './dto/settings.dto.js';
import { CompanySettingEntity } from './entities/company-setting.entity.js';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(CompanySettingEntity)
    private readonly settingsRepo: Repository<CompanySettingEntity>,
    private readonly auditService: AuditService,
  ) {}

  async getOrCreate(): Promise<CompanySettingEntity> {
    const existing = await this.settingsRepo.find();
    if (existing.length > 0) {
      return existing[0];
    }
    return this.settingsRepo.save(
      this.settingsRepo.create({
        companyName: 'SSJ GLOBAL LLP',
        domain: 'ssjglobal.co.in',
        gstNumber: '24AGBFS1899N1ZB',
        address:
          '301/A, Anhil Complex, The Swastik Co-op Housing Society, C.G. Road, Ahmedabad 390009',
        phone: '+91 9737440009',
        whatsappNumber: '919737440009',
        email: 'ssjglobal.llp@gmail.com',
        lowStockDefaultThreshold: 100,
        expiryAlertDays: 30,
        defaultCurrency: 'INR',
      }),
    );
  }

  async getPublicSettings() {
    const s = await this.getOrCreate();
    return {
      companyName: s.companyName,
      domain: s.domain,
      iecNumber: s.iecNumber?.trim() || null,
      gstNumber: s.gstNumber?.trim() || null,
      address: s.address?.trim() || null,
      phone: s.phone?.trim() || null,
      whatsappNumber: s.whatsappNumber?.trim() || null,
      email: s.email?.trim() || null,
    };
  }

  async update(dto: UpdateSettingsDto, actor: AuthUser) {
    const current = await this.getOrCreate();
    const before = { ...current };

    const clean = (v?: string | null) =>
      v === undefined ? undefined : v?.trim() || null;

    if (dto.companyName !== undefined)
      current.companyName = dto.companyName.trim();
    if (dto.domain !== undefined) current.domain = dto.domain.trim();
    if (dto.iecNumber !== undefined)
      current.iecNumber = clean(dto.iecNumber) ?? null;
    if (dto.gstNumber !== undefined)
      current.gstNumber = clean(dto.gstNumber) ?? null;
    if (dto.address !== undefined) current.address = clean(dto.address) ?? null;
    if (dto.phone !== undefined) current.phone = clean(dto.phone) ?? null;
    if (dto.whatsappNumber !== undefined)
      current.whatsappNumber = clean(dto.whatsappNumber) ?? null;
    if (dto.email !== undefined) current.email = clean(dto.email) ?? null;
    if (dto.lowStockDefaultThreshold !== undefined)
      current.lowStockDefaultThreshold = dto.lowStockDefaultThreshold;
    if (dto.expiryAlertDays !== undefined)
      current.expiryAlertDays = dto.expiryAlertDays;
    if (dto.defaultCurrency !== undefined)
      current.defaultCurrency = dto.defaultCurrency.trim();

    const saved = await this.settingsRepo.save(current);

    await this.auditService.record({
      actorId: actor.id,
      actorEmail: actor.email,
      action: 'SETTINGS_UPDATED',
      entityType: 'COMPANY_SETTINGS',
      entityId: saved.id,
      beforeData: before as unknown as Record<string, unknown>,
      afterData: saved as unknown as Record<string, unknown>,
    });

    return saved;
  }
}

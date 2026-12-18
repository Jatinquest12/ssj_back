var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditService } from '../audit/audit.service.js';
import { CompanySettingEntity } from './entities/company-setting.entity.js';
let SettingsService = class SettingsService {
    settingsRepo;
    auditService;
    constructor(settingsRepo, auditService) {
        this.settingsRepo = settingsRepo;
        this.auditService = auditService;
    }
    async getOrCreate() {
        const existing = await this.settingsRepo.find();
        if (existing.length > 0) {
            return existing[0];
        }
        return this.settingsRepo.save(this.settingsRepo.create({
            companyName: 'SSJ GLOBAL LLP',
            domain: 'ssjglobal.co.in',
            lowStockDefaultThreshold: 100,
            expiryAlertDays: 30,
            defaultCurrency: 'INR',
        }));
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
    async update(dto, actor) {
        const current = await this.getOrCreate();
        const before = { ...current };
        const clean = (v) => v === undefined ? undefined : v?.trim() || null;
        if (dto.companyName !== undefined)
            current.companyName = dto.companyName.trim();
        if (dto.domain !== undefined)
            current.domain = dto.domain.trim();
        if (dto.iecNumber !== undefined)
            current.iecNumber = clean(dto.iecNumber) ?? null;
        if (dto.gstNumber !== undefined)
            current.gstNumber = clean(dto.gstNumber) ?? null;
        if (dto.address !== undefined)
            current.address = clean(dto.address) ?? null;
        if (dto.phone !== undefined)
            current.phone = clean(dto.phone) ?? null;
        if (dto.whatsappNumber !== undefined)
            current.whatsappNumber = clean(dto.whatsappNumber) ?? null;
        if (dto.email !== undefined)
            current.email = clean(dto.email) ?? null;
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
            beforeData: before,
            afterData: saved,
        });
        return saved;
    }
};
SettingsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(CompanySettingEntity)),
    __metadata("design:paramtypes", [Repository,
        AuditService])
], SettingsService);
export { SettingsService };
//# sourceMappingURL=settings.service.js.map
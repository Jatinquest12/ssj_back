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
import { AuditLogEntity } from './entities/audit-log.entity.js';
let AuditService = class AuditService {
    auditRepo;
    constructor(auditRepo) {
        this.auditRepo = auditRepo;
    }
    async record(input, manager) {
        const repo = manager
            ? manager.getRepository(AuditLogEntity)
            : this.auditRepo;
        const entry = repo.create({
            actorId: input.actorId ?? null,
            actorEmail: input.actorEmail ?? null,
            action: input.action,
            entityType: input.entityType,
            entityId: input.entityId ?? null,
            beforeData: input.beforeData ?? null,
            afterData: input.afterData ?? null,
            reason: input.reason ?? null,
            ipAddress: input.ipAddress ?? null,
        });
        return repo.save(entry);
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.auditRepo
            .createQueryBuilder('audit')
            .leftJoinAndSelect('audit.actor', 'actor')
            .orderBy('audit.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.action) {
            qb.andWhere('audit.action = :action', { action: query.action });
        }
        if (query.entityType) {
            qb.andWhere('audit.entityType = :entityType', {
                entityType: query.entityType,
            });
        }
        if (query.search) {
            qb.andWhere('(audit.actorEmail ILIKE :q OR audit.action ILIKE :q OR audit.entityType ILIKE :q OR audit.reason ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return {
            items: items.map((item) => ({
                id: item.id,
                actorId: item.actorId,
                actorEmail: item.actorEmail,
                actorName: item.actor?.fullName ?? null,
                action: item.action,
                entityType: item.entityType,
                entityId: item.entityId,
                beforeData: item.beforeData,
                afterData: item.afterData,
                reason: item.reason,
                ipAddress: item.ipAddress,
                createdAt: item.createdAt,
            })),
            total,
            page,
            limit,
        };
    }
};
AuditService = __decorate([
    Injectable(),
    __param(0, InjectRepository(AuditLogEntity)),
    __metadata("design:paramtypes", [Repository])
], AuditService);
export { AuditService };
//# sourceMappingURL=audit.service.js.map
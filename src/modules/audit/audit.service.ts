import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { AuditLogEntity } from './entities/audit-log.entity.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

export interface RecordAuditInput {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  beforeData?: Record<string, unknown> | null;
  afterData?: Record<string, unknown> | null;
  reason?: string | null;
  ipAddress?: string | null;
}

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLogEntity)
    private readonly auditRepo: Repository<AuditLogEntity>,
  ) {}

  async record(
    input: RecordAuditInput,
    manager?: EntityManager,
  ): Promise<AuditLogEntity> {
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

  async findAll(query: PaginationQueryDto & { action?: string; entityType?: string }) {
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
      qb.andWhere(
        '(audit.actorEmail ILIKE :q OR audit.action ILIKE :q OR audit.entityType ILIKE :q OR audit.reason ILIKE :q)',
        { q: `%${query.search}%` },
      );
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
}

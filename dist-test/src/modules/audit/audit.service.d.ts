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
export declare class AuditService {
    private readonly auditRepo;
    constructor(auditRepo: Repository<AuditLogEntity>);
    record(input: RecordAuditInput, manager?: EntityManager): Promise<AuditLogEntity>;
    findAll(query: PaginationQueryDto & {
        action?: string;
        entityType?: string;
    }): Promise<{
        items: {
            id: string;
            actorId: string | null;
            actorEmail: string | null;
            actorName: string | null;
            action: string;
            entityType: string;
            entityId: string | null;
            beforeData: Record<string, unknown> | null;
            afterData: Record<string, unknown> | null;
            reason: string | null;
            ipAddress: string | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
}

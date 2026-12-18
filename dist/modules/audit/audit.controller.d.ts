import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { AuditService } from './audit.service.js';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    findAll(query: PaginationQueryDto, action?: string, entityType?: string): Promise<{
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

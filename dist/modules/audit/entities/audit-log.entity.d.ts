import type { Relation } from 'typeorm';
import type { UserEntity } from '../../users/entities/user.entity.js';
export declare class AuditLogEntity {
    id: string;
    actorId: string | null;
    actor: Relation<UserEntity | null>;
    actorEmail: string | null;
    action: string;
    entityType: string;
    entityId: string | null;
    beforeData: Record<string, unknown> | null;
    afterData: Record<string, unknown> | null;
    reason: string | null;
    ipAddress: string | null;
    createdAt: Date;
}

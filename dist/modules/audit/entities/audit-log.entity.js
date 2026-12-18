var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, } from 'typeorm';
let AuditLogEntity = class AuditLogEntity {
    id;
    actorId;
    actor;
    actorEmail;
    action;
    entityType;
    entityId;
    beforeData;
    afterData;
    reason;
    ipAddress;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], AuditLogEntity.prototype, "id", void 0);
__decorate([
    Index('idx_audit_logs_actor_id'),
    Column({ name: 'actor_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "actorId", void 0);
__decorate([
    ManyToOne('UserEntity', { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'actor_id' }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "actor", void 0);
__decorate([
    Column({ name: 'actor_email', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "actorEmail", void 0);
__decorate([
    Index('idx_audit_logs_action'),
    Column({ name: 'action', type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], AuditLogEntity.prototype, "action", void 0);
__decorate([
    Index('idx_audit_logs_entity'),
    Column({ name: 'entity_type', type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], AuditLogEntity.prototype, "entityType", void 0);
__decorate([
    Column({ name: 'entity_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "entityId", void 0);
__decorate([
    Column({ name: 'before_data', type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "beforeData", void 0);
__decorate([
    Column({ name: 'after_data', type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "afterData", void 0);
__decorate([
    Column({ name: 'reason', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "reason", void 0);
__decorate([
    Column({ name: 'ip_address', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], AuditLogEntity.prototype, "ipAddress", void 0);
__decorate([
    Index('idx_audit_logs_created_at'),
    CreateDateColumn({ name: 'created_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], AuditLogEntity.prototype, "createdAt", void 0);
AuditLogEntity = __decorate([
    Entity({ name: 'audit_logs' })
], AuditLogEntity);
export { AuditLogEntity };
//# sourceMappingURL=audit-log.entity.js.map
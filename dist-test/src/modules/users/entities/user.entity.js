var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { UserRole } from '../../../common/enums/domain.enums.js';
let UserEntity = class UserEntity extends SoftDeleteUuidEntity {
    fullName;
    email;
    passwordHash;
    role;
    isActive;
    refreshTokenHash;
    lastLoginAt;
};
__decorate([
    Column({ name: 'full_name', type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], UserEntity.prototype, "fullName", void 0);
__decorate([
    Index('idx_users_email_unique', { unique: true }),
    Column({ name: 'email', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], UserEntity.prototype, "email", void 0);
__decorate([
    Column({ name: 'password_hash', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], UserEntity.prototype, "passwordHash", void 0);
__decorate([
    Column({
        name: 'role',
        type: 'enum',
        enum: UserRole,
        default: UserRole.STAFF,
    }),
    __metadata("design:type", String)
], UserEntity.prototype, "role", void 0);
__decorate([
    Column({ name: 'is_active', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], UserEntity.prototype, "isActive", void 0);
__decorate([
    Column({
        name: 'refresh_token_hash',
        type: 'varchar',
        length: 255,
        nullable: true,
    }),
    __metadata("design:type", Object)
], UserEntity.prototype, "refreshTokenHash", void 0);
__decorate([
    Column({ name: 'last_login_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "lastLoginAt", void 0);
UserEntity = __decorate([
    Entity({ name: 'users' })
], UserEntity);
export { UserEntity };
//# sourceMappingURL=user.entity.js.map
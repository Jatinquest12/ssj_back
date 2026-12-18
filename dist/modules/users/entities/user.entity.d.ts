import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { UserRole } from '../../../common/enums/domain.enums.js';
export declare class UserEntity extends SoftDeleteUuidEntity {
    fullName: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    refreshTokenHash: string | null;
    lastLoginAt: Date | null;
}

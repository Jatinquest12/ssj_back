import { Repository } from 'typeorm';
import { UserRole } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto.js';
import { UserEntity } from './entities/user.entity.js';
export declare class UsersService {
    private readonly userRepo;
    private readonly auditService;
    constructor(userRepo: Repository<UserEntity>, auditService: AuditService);
    findAll(): Promise<{
        id: string;
        fullName: string;
        email: string;
        role: UserRole;
        isActive: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    create(dto: CreateUserDto, actor: AuthUser): Promise<{
        id: string;
        fullName: string;
        email: string;
        role: UserRole;
        isActive: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateUserDto, actor: AuthUser): Promise<{
        id: string;
        fullName: string;
        email: string;
        role: UserRole;
        isActive: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string, actor: AuthUser): Promise<{
        deleted: boolean;
    }>;
    private sanitize;
}

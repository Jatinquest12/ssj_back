import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { AuditService } from '../audit/audit.service.js';
import { UserEntity } from '../users/entities/user.entity.js';
export declare class AuthService {
    private readonly userRepo;
    private readonly jwtService;
    private readonly configService;
    private readonly auditService;
    constructor(userRepo: Repository<UserEntity>, jwtService: JwtService, configService: ConfigService, auditService: AuditService);
    login(email: string, password: string, ipAddress?: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: import("../../common/enums/domain.enums.js").UserRole;
        };
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: import("../../common/enums/domain.enums.js").UserRole;
        };
    }>;
    logout(userId: string): Promise<{
        loggedOut: boolean;
    }>;
    private issueTokens;
    private getRefreshSecret;
}

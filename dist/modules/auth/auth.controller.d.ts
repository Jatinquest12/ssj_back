import type { Request } from 'express';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuthService } from './auth.service.js';
import { LoginDto, RefreshTokenDto } from './dto/auth.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto, req: Request): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: import("../../common/enums/domain.enums.js").UserRole;
        };
    }>;
    refresh(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: import("../../common/enums/domain.enums.js").UserRole;
        };
    }>;
    logout(user: AuthUser): Promise<{
        loggedOut: boolean;
    }>;
    me(user: AuthUser): AuthUser;
}

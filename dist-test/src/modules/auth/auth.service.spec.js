import { UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { describe, expect, it, vi } from 'vitest';
import { UserRole } from '../../common/enums/domain.enums.js';
import { AuthService } from './auth.service.js';
describe('AuthService (Unit)', () => {
    function createAuthService(userRecord) {
        const userRepo = {
            findOne: vi.fn().mockResolvedValue(userRecord),
            save: vi.fn().mockImplementation(async (u) => u),
            update: vi.fn().mockResolvedValue({ affected: 1 }),
        };
        const jwtService = {
            signAsync: vi
                .fn()
                .mockResolvedValueOnce('access-jwt')
                .mockResolvedValueOnce('refresh-jwt'),
            verifyAsync: vi.fn().mockResolvedValue({
                sub: userRecord?.id ?? 'user-1',
                email: userRecord?.email ?? 'admin@ssjglobal.co.in',
                role: UserRole.ADMIN,
                type: 'refresh',
            }),
        };
        const configService = {
            get: vi.fn((key) => {
                if (key === 'JWT_ACCESS_SECRET')
                    return 'test-access-secret';
                if (key === 'JWT_REFRESH_SECRET')
                    return 'test-refresh-secret';
                if (key === 'JWT_ACCESS_EXPIRES_IN')
                    return '15m';
                if (key === 'JWT_REFRESH_EXPIRES_IN')
                    return '7d';
                return undefined;
            }),
        };
        const auditService = {
            record: vi.fn().mockResolvedValue({ id: 'audit-1' }),
        };
        return {
            service: new AuthService(userRepo, jwtService, configService, auditService),
            userRepo,
            jwtService,
            auditService,
        };
    }
    it('logs in valid active user and returns tokens', async () => {
        const passwordHash = await bcrypt.hash('Secret@123', 10);
        const { service, userRepo, auditService } = createAuthService({
            id: 'user-1',
            fullName: 'Partner Admin',
            email: 'admin@ssjglobal.co.in',
            passwordHash,
            role: UserRole.ADMIN,
            isActive: true,
        });
        const result = await service.login('admin@ssjglobal.co.in', 'Secret@123');
        expect(result.accessToken).toBe('access-jwt');
        expect(result.refreshToken).toBe('refresh-jwt');
        expect(result.user.role).toBe(UserRole.ADMIN);
        expect(userRepo.save).toHaveBeenCalled();
        expect(auditService.record).toHaveBeenCalledWith(expect.objectContaining({ action: 'AUTH_LOGIN' }));
    });
    it('rejects invalid password', async () => {
        const passwordHash = await bcrypt.hash('Secret@123', 10);
        const { service } = createAuthService({
            id: 'user-1',
            email: 'admin@ssjglobal.co.in',
            passwordHash,
            role: UserRole.ADMIN,
            isActive: true,
        });
        await expect(service.login('admin@ssjglobal.co.in', 'WrongPassword')).rejects.toThrow(UnauthorizedException);
    });
    it('rotates refresh token only when stored hash matches', async () => {
        const validRefreshHash = await bcrypt.hash('old-refresh-token', 10);
        const { service } = createAuthService({
            id: 'user-1',
            fullName: 'Partner Admin',
            email: 'admin@ssjglobal.co.in',
            role: UserRole.ADMIN,
            isActive: true,
            refreshTokenHash: validRefreshHash,
        });
        const rotated = await service.refresh('old-refresh-token');
        expect(rotated.accessToken).toBe('access-jwt');
        expect(rotated.refreshToken).toBe('refresh-jwt');
    });
    it('rejects tampered refresh token', async () => {
        const validRefreshHash = await bcrypt.hash('old-refresh-token', 10);
        const { service } = createAuthService({
            id: 'user-1',
            email: 'admin@ssjglobal.co.in',
            role: UserRole.ADMIN,
            isActive: true,
            refreshTokenHash: validRefreshHash,
        });
        await expect(service.refresh('stolen-token')).rejects.toThrow(UnauthorizedException);
    });
});
//# sourceMappingURL=auth.service.spec.js.map
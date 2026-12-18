var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, UnauthorizedException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { AuditService } from '../audit/audit.service.js';
import { UserEntity } from '../users/entities/user.entity.js';
let AuthService = class AuthService {
    userRepo;
    jwtService;
    configService;
    auditService;
    constructor(userRepo, jwtService, configService, auditService) {
        this.userRepo = userRepo;
        this.jwtService = jwtService;
        this.configService = configService;
        this.auditService = auditService;
    }
    async login(email, password, ipAddress) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.userRepo.findOne({
            where: { email: normalizedEmail },
        });
        if (!user || !user.isActive) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const tokens = await this.issueTokens(user);
        user.lastLoginAt = new Date();
        user.refreshTokenHash = await bcrypt.hash(tokens.refreshToken, 10);
        await this.userRepo.save(user);
        await this.auditService.record({
            actorId: user.id,
            actorEmail: user.email,
            action: 'AUTH_LOGIN',
            entityType: 'USER',
            entityId: user.id,
            ipAddress: ipAddress ?? null,
        });
        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
            },
            ...tokens,
        };
    }
    async refresh(refreshToken) {
        let payload;
        try {
            payload = await this.jwtService.verifyAsync(refreshToken, {
                secret: this.getRefreshSecret(),
            });
        }
        catch {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
        if (payload.type !== 'refresh') {
            throw new UnauthorizedException('Invalid token type');
        }
        const user = await this.userRepo.findOne({ where: { id: payload.sub } });
        if (!user || !user.isActive || !user.refreshTokenHash) {
            throw new UnauthorizedException('Session no longer valid');
        }
        const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
        if (!matches) {
            throw new UnauthorizedException('Refresh token revoked');
        }
        const tokens = await this.issueTokens(user);
        user.refreshTokenHash = await bcrypt.hash(tokens.refreshToken, 10);
        await this.userRepo.save(user);
        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
            },
            ...tokens,
        };
    }
    async logout(userId) {
        await this.userRepo.update({ id: userId }, { refreshTokenHash: null });
        return { loggedOut: true };
    }
    async issueTokens(user) {
        const accessSecret = this.configService.get('JWT_ACCESS_SECRET') ??
            'ssj-dev-access-secret-change-in-production-32chars';
        const refreshSecret = this.getRefreshSecret();
        const accessExpiresIn = this.configService.get('JWT_ACCESS_EXPIRES_IN') ?? '15m';
        const refreshExpiresIn = this.configService.get('JWT_REFRESH_EXPIRES_IN') ?? '7d';
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync({
                sub: user.id,
                email: user.email,
                role: user.role,
                type: 'access',
            }, { secret: accessSecret, expiresIn: accessExpiresIn }),
            this.jwtService.signAsync({
                sub: user.id,
                email: user.email,
                role: user.role,
                type: 'refresh',
            }, { secret: refreshSecret, expiresIn: refreshExpiresIn }),
        ]);
        return { accessToken, refreshToken };
    }
    getRefreshSecret() {
        return (this.configService.get('JWT_REFRESH_SECRET') ??
            'ssj-dev-refresh-secret-change-in-production-32chars');
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UserEntity)),
    __metadata("design:paramtypes", [Repository,
        JwtService,
        ConfigService,
        AuditService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map
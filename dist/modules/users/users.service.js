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
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { UserRole } from '../../common/enums/domain.enums.js';
import { AuditService } from '../audit/audit.service.js';
import { UserEntity } from './entities/user.entity.js';
let UsersService = class UsersService {
    userRepo;
    auditService;
    constructor(userRepo, auditService) {
        this.userRepo = userRepo;
        this.auditService = auditService;
    }
    async findAll() {
        const users = await this.userRepo.find({
            order: { createdAt: 'DESC' },
        });
        return users.map((u) => this.sanitize(u));
    }
    async create(dto, actor) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.userRepo.findOne({ where: { email } });
        if (existing) {
            throw new ConflictException(`User with email ${email} already exists`);
        }
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const created = await this.userRepo.save(this.userRepo.create({
            fullName: dto.fullName.trim(),
            email,
            passwordHash,
            role: dto.role,
            isActive: dto.isActive ?? true,
        }));
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'USER_CREATED',
            entityType: 'USER',
            entityId: created.id,
            afterData: { email: created.email, role: created.role },
        });
        return this.sanitize(created);
    }
    async update(id, dto, actor) {
        const user = await this.userRepo.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        if (id === actor.id && dto.isActive === false) {
            throw new BadRequestException('You cannot deactivate your own account');
        }
        if (id === actor.id && dto.role && dto.role !== UserRole.ADMIN) {
            throw new BadRequestException('You cannot downgrade your own Admin role');
        }
        const before = {
            fullName: user.fullName,
            role: user.role,
            isActive: user.isActive,
        };
        if (dto.fullName !== undefined)
            user.fullName = dto.fullName.trim();
        if (dto.role !== undefined)
            user.role = dto.role;
        if (dto.isActive !== undefined)
            user.isActive = dto.isActive;
        if (dto.password) {
            user.passwordHash = await bcrypt.hash(dto.password, 12);
            user.refreshTokenHash = null;
        }
        const saved = await this.userRepo.save(user);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'USER_UPDATED',
            entityType: 'USER',
            entityId: saved.id,
            beforeData: before,
            afterData: {
                fullName: saved.fullName,
                role: saved.role,
                isActive: saved.isActive,
            },
        });
        return this.sanitize(saved);
    }
    async remove(id, actor) {
        if (id === actor.id) {
            throw new BadRequestException('You cannot delete your own account');
        }
        const user = await this.userRepo.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        await this.userRepo.softDelete(id);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'USER_DELETED',
            entityType: 'USER',
            entityId: id,
        });
        return { deleted: true };
    }
    sanitize(u) {
        return {
            id: u.id,
            fullName: u.fullName,
            email: u.email,
            role: u.role,
            isActive: u.isActive,
            lastLoginAt: u.lastLoginAt,
            createdAt: u.createdAt,
            updatedAt: u.updatedAt,
        };
    }
};
UsersService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UserEntity)),
    __metadata("design:paramtypes", [Repository,
        AuditService])
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map
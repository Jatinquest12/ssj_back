import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { UserRole } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto.js';
import { UserEntity } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly auditService: AuditService,
  ) {}

  async findAll() {
    const users = await this.userRepo.find({
      order: { createdAt: 'DESC' },
    });
    return users.map((u) => this.sanitize(u));
  }

  async create(dto: CreateUserDto, actor: AuthUser) {
    const email = dto.email.trim().toLowerCase();
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException(`User with email ${email} already exists`);
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const created = await this.userRepo.save(
      this.userRepo.create({
        fullName: dto.fullName.trim(),
        email,
        passwordHash,
        role: dto.role,
        isActive: dto.isActive ?? true,
      }),
    );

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

  async update(id: string, dto: UpdateUserDto, actor: AuthUser) {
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

    if (dto.fullName !== undefined) user.fullName = dto.fullName.trim();
    if (dto.role !== undefined) user.role = dto.role;
    if (dto.isActive !== undefined) user.isActive = dto.isActive;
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

  async remove(id: string, actor: AuthUser) {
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

  private sanitize(u: UserEntity) {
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
}

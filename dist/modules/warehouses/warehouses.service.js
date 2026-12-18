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
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WarehouseEntity } from './entities/warehouse.entity.js';
let WarehousesService = class WarehousesService {
    warehouseRepo;
    constructor(warehouseRepo) {
        this.warehouseRepo = warehouseRepo;
    }
    findAll() {
        return this.warehouseRepo.find({
            order: { createdAt: 'ASC' },
        });
    }
    async create(dto) {
        const code = dto.code.trim().toUpperCase();
        const existing = await this.warehouseRepo.findOne({ where: { code } });
        if (existing) {
            throw new ConflictException(`Warehouse code "${code}" already exists`);
        }
        return this.warehouseRepo.save(this.warehouseRepo.create({
            name: dto.name.trim(),
            code,
            address: dto.address?.trim() ?? null,
            city: dto.city?.trim() ?? null,
            state: dto.state?.trim() ?? null,
            country: dto.country?.trim() || 'India',
            isActive: dto.isActive ?? true,
        }));
    }
    async update(id, dto) {
        const warehouse = await this.warehouseRepo.findOne({ where: { id } });
        if (!warehouse)
            throw new NotFoundException('Warehouse not found');
        if (dto.code !== undefined) {
            const code = dto.code.trim().toUpperCase();
            const conflict = await this.warehouseRepo.findOne({ where: { code } });
            if (conflict && conflict.id !== id) {
                throw new ConflictException(`Warehouse code "${code}" already exists`);
            }
            warehouse.code = code;
        }
        if (dto.name !== undefined)
            warehouse.name = dto.name.trim();
        if (dto.address !== undefined) {
            warehouse.address = dto.address?.trim() || null;
        }
        if (dto.city !== undefined)
            warehouse.city = dto.city?.trim() || null;
        if (dto.state !== undefined)
            warehouse.state = dto.state?.trim() || null;
        if (dto.country !== undefined)
            warehouse.country = dto.country.trim();
        if (dto.isActive !== undefined)
            warehouse.isActive = dto.isActive;
        return this.warehouseRepo.save(warehouse);
    }
    async remove(id) {
        const warehouse = await this.warehouseRepo.findOne({ where: { id } });
        if (!warehouse)
            throw new NotFoundException('Warehouse not found');
        await this.warehouseRepo.softDelete(id);
        return { deleted: true };
    }
};
WarehousesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(WarehouseEntity)),
    __metadata("design:paramtypes", [Repository])
], WarehousesService);
export { WarehousesService };
//# sourceMappingURL=warehouses.service.js.map
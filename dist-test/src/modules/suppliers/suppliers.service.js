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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { SupplierEntity } from './entities/supplier.entity.js';
let SuppliersService = class SuppliersService {
    supplierRepo;
    orderRepo;
    constructor(supplierRepo, orderRepo) {
        this.supplierRepo = supplierRepo;
        this.orderRepo = orderRepo;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.supplierRepo
            .createQueryBuilder('s')
            .orderBy('s.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.search) {
            qb.andWhere('(s.companyName ILIKE :q OR s.contactPerson ILIKE :q OR s.country ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return { items, total, page, limit };
    }
    async findOne(id) {
        const supplier = await this.supplierRepo.findOne({ where: { id } });
        if (!supplier)
            throw new NotFoundException('Supplier not found');
        const linkedOrders = await this.orderRepo.find({
            where: { supplierId: id },
            order: { createdAt: 'DESC' },
            take: 25,
        });
        return { ...supplier, linkedOrders };
    }
    create(dto) {
        return this.supplierRepo.save(this.supplierRepo.create({
            companyName: dto.companyName.trim(),
            contactPerson: dto.contactPerson?.trim() ?? null,
            email: dto.email?.trim() ?? null,
            phone: dto.phone?.trim() ?? null,
            country: dto.country.trim(),
            address: dto.address?.trim() ?? null,
            taxId: dto.taxId?.trim() ?? null,
            notes: dto.notes?.trim() ?? null,
            isActive: dto.isActive ?? true,
        }));
    }
    async update(id, dto) {
        const supplier = await this.supplierRepo.findOne({ where: { id } });
        if (!supplier)
            throw new NotFoundException('Supplier not found');
        if (dto.companyName !== undefined)
            supplier.companyName = dto.companyName.trim();
        if (dto.contactPerson !== undefined)
            supplier.contactPerson = dto.contactPerson?.trim() || null;
        if (dto.email !== undefined)
            supplier.email = dto.email?.trim() || null;
        if (dto.phone !== undefined)
            supplier.phone = dto.phone?.trim() || null;
        if (dto.country !== undefined)
            supplier.country = dto.country.trim();
        if (dto.address !== undefined)
            supplier.address = dto.address?.trim() || null;
        if (dto.taxId !== undefined)
            supplier.taxId = dto.taxId?.trim() || null;
        if (dto.notes !== undefined)
            supplier.notes = dto.notes?.trim() || null;
        if (dto.isActive !== undefined)
            supplier.isActive = dto.isActive;
        return this.supplierRepo.save(supplier);
    }
    async remove(id) {
        const supplier = await this.supplierRepo.findOne({ where: { id } });
        if (!supplier)
            throw new NotFoundException('Supplier not found');
        await this.supplierRepo.softDelete(id);
        return { deleted: true };
    }
};
SuppliersService = __decorate([
    Injectable(),
    __param(0, InjectRepository(SupplierEntity)),
    __param(1, InjectRepository(OrderEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], SuppliersService);
export { SuppliersService };
//# sourceMappingURL=suppliers.service.js.map
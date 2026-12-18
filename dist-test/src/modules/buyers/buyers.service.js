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
import { BuyerEntity } from './entities/buyer.entity.js';
let BuyersService = class BuyersService {
    buyerRepo;
    orderRepo;
    constructor(buyerRepo, orderRepo) {
        this.buyerRepo = buyerRepo;
        this.orderRepo = orderRepo;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.buyerRepo
            .createQueryBuilder('b')
            .orderBy('b.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.search) {
            qb.andWhere('(b.companyName ILIKE :q OR b.contactPerson ILIKE :q OR b.country ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return { items, total, page, limit };
    }
    async findOne(id) {
        const buyer = await this.buyerRepo.findOne({ where: { id } });
        if (!buyer)
            throw new NotFoundException('Buyer not found');
        const linkedOrders = await this.orderRepo.find({
            where: { buyerId: id },
            order: { createdAt: 'DESC' },
            take: 25,
        });
        return { ...buyer, linkedOrders };
    }
    create(dto) {
        return this.buyerRepo.save(this.buyerRepo.create({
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
        const buyer = await this.buyerRepo.findOne({ where: { id } });
        if (!buyer)
            throw new NotFoundException('Buyer not found');
        if (dto.companyName !== undefined)
            buyer.companyName = dto.companyName.trim();
        if (dto.contactPerson !== undefined)
            buyer.contactPerson = dto.contactPerson?.trim() || null;
        if (dto.email !== undefined)
            buyer.email = dto.email?.trim() || null;
        if (dto.phone !== undefined)
            buyer.phone = dto.phone?.trim() || null;
        if (dto.country !== undefined)
            buyer.country = dto.country.trim();
        if (dto.address !== undefined)
            buyer.address = dto.address?.trim() || null;
        if (dto.taxId !== undefined)
            buyer.taxId = dto.taxId?.trim() || null;
        if (dto.notes !== undefined)
            buyer.notes = dto.notes?.trim() || null;
        if (dto.isActive !== undefined)
            buyer.isActive = dto.isActive;
        return this.buyerRepo.save(buyer);
    }
    async remove(id) {
        const buyer = await this.buyerRepo.findOne({ where: { id } });
        if (!buyer)
            throw new NotFoundException('Buyer not found');
        await this.buyerRepo.softDelete(id);
        return { deleted: true };
    }
};
BuyersService = __decorate([
    Injectable(),
    __param(0, InjectRepository(BuyerEntity)),
    __param(1, InjectRepository(OrderEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], BuyersService);
export { BuyersService };
//# sourceMappingURL=buyers.service.js.map
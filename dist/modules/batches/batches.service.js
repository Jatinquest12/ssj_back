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
import { ProductEntity } from '../products/entities/product.entity.js';
import { BatchEntity } from './entities/batch.entity.js';
let BatchesService = class BatchesService {
    batchRepo;
    productRepo;
    constructor(batchRepo, productRepo) {
        this.batchRepo = batchRepo;
        this.productRepo = productRepo;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 50;
        const qb = this.batchRepo
            .createQueryBuilder('batch')
            .leftJoinAndSelect('batch.product', 'product')
            .orderBy('batch.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.productId) {
            qb.andWhere('batch.productId = :productId', {
                productId: query.productId,
            });
        }
        if (query.search) {
            qb.andWhere('(batch.batchNumber ILIKE :q OR batch.origin ILIKE :q OR product.name ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return { items, total, page, limit };
    }
    async create(dto) {
        const product = await this.productRepo.findOne({
            where: { id: dto.productId },
        });
        if (!product)
            throw new NotFoundException('Product not found');
        const batchNumber = dto.batchNumber.trim().toUpperCase();
        const existing = await this.batchRepo.findOne({
            where: { productId: dto.productId, batchNumber },
        });
        if (existing) {
            throw new ConflictException(`Batch "${batchNumber}" already exists for this product`);
        }
        return this.batchRepo.save(this.batchRepo.create({
            productId: dto.productId,
            batchNumber,
            origin: dto.origin?.trim() ?? null,
            packingDate: dto.packingDate ?? null,
            expiryDate: dto.expiryDate ?? null,
            unitCost: dto.unitCost !== undefined ? String(dto.unitCost) : null,
            notes: dto.notes?.trim() ?? null,
        }));
    }
    async update(id, dto) {
        const batch = await this.batchRepo.findOne({ where: { id } });
        if (!batch)
            throw new NotFoundException('Batch not found');
        if (dto.origin !== undefined)
            batch.origin = dto.origin?.trim() || null;
        if (dto.packingDate !== undefined)
            batch.packingDate = dto.packingDate;
        if (dto.expiryDate !== undefined)
            batch.expiryDate = dto.expiryDate;
        if (dto.unitCost !== undefined) {
            batch.unitCost = dto.unitCost !== null ? String(dto.unitCost) : null;
        }
        if (dto.notes !== undefined)
            batch.notes = dto.notes?.trim() || null;
        return this.batchRepo.save(batch);
    }
};
BatchesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(BatchEntity)),
    __param(1, InjectRepository(ProductEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], BatchesService);
export { BatchesService };
//# sourceMappingURL=batches.service.js.map
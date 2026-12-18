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
import { CategoryEntity } from './entities/category.entity.js';
function toSlug(input) {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
let CategoriesService = class CategoriesService {
    categoryRepo;
    constructor(categoryRepo) {
        this.categoryRepo = categoryRepo;
    }
    findAll() {
        return this.categoryRepo.find({
            order: { sortOrder: 'ASC', name: 'ASC' },
        });
    }
    async create(dto) {
        const slug = toSlug(dto.slug ?? dto.name);
        const existing = await this.categoryRepo.findOne({ where: { slug } });
        if (existing) {
            throw new ConflictException(`Category slug "${slug}" already exists`);
        }
        return this.categoryRepo.save(this.categoryRepo.create({
            name: dto.name.trim(),
            slug,
            description: dto.description?.trim() ?? null,
            sortOrder: dto.sortOrder ?? 0,
        }));
    }
    async update(id, dto) {
        const category = await this.categoryRepo.findOne({ where: { id } });
        if (!category) {
            throw new NotFoundException('Category not found');
        }
        if (dto.name !== undefined)
            category.name = dto.name.trim();
        if (dto.slug !== undefined) {
            const nextSlug = toSlug(dto.slug);
            const conflict = await this.categoryRepo.findOne({
                where: { slug: nextSlug },
            });
            if (conflict && conflict.id !== id) {
                throw new ConflictException(`Category slug "${nextSlug}" already exists`);
            }
            category.slug = nextSlug;
        }
        if (dto.description !== undefined) {
            category.description = dto.description?.trim() || null;
        }
        if (dto.sortOrder !== undefined)
            category.sortOrder = dto.sortOrder;
        return this.categoryRepo.save(category);
    }
    async remove(id) {
        const category = await this.categoryRepo.findOne({ where: { id } });
        if (!category) {
            throw new NotFoundException('Category not found');
        }
        await this.categoryRepo.softDelete(id);
        return { deleted: true };
    }
};
CategoriesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(CategoryEntity)),
    __metadata("design:paramtypes", [Repository])
], CategoriesService);
export { CategoriesService };
//# sourceMappingURL=categories.service.js.map
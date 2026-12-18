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
import { DataSource, Repository } from 'typeorm';
import { AuditService } from '../audit/audit.service.js';
import { CategoryEntity } from '../categories/entities/category.entity.js';
import { ProductRequiredDocumentEntity } from '../documents/entities/product-required-document.entity.js';
import { ProductEntity } from './entities/product.entity.js';
function toSlug(input) {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
let ProductsService = class ProductsService {
    productRepo;
    categoryRepo;
    reqDocRepo;
    dataSource;
    auditService;
    constructor(productRepo, categoryRepo, reqDocRepo, dataSource, auditService) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
        this.reqDocRepo = reqDocRepo;
        this.dataSource = dataSource;
        this.auditService = auditService;
    }
    async findPublicList() {
        const products = await this.productRepo.find({
            where: { isActive: true, showOnWebsite: true },
            relations: { category: true },
            order: { createdAt: 'ASC' },
        });
        return products.map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            sku: p.sku,
            hsnCode: p.hsnCode,
            unit: p.unit,
            gradeVariant: p.gradeVariant,
            description: p.description,
            specifications: p.specifications,
            imageUrl: p.imageUrl,
            category: p.category
                ? { id: p.category.id, name: p.category.name, slug: p.category.slug }
                : null,
        }));
    }
    async findPublicBySlug(slug) {
        const product = await this.productRepo.findOne({
            where: { slug, isActive: true, showOnWebsite: true },
            relations: { category: true },
        });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        const requiredDocs = await this.reqDocRepo.find({
            where: { productId: product.id },
            relations: { documentType: true },
        });
        return {
            id: product.id,
            name: product.name,
            slug: product.slug,
            sku: product.sku,
            hsnCode: product.hsnCode,
            unit: product.unit,
            gradeVariant: product.gradeVariant,
            description: product.description,
            specifications: product.specifications,
            imageUrl: product.imageUrl,
            category: product.category
                ? {
                    id: product.category.id,
                    name: product.category.name,
                    slug: product.category.slug,
                }
                : null,
            complianceChecklist: requiredDocs.map((r) => ({
                name: r.documentType.name,
                code: r.documentType.code,
                scope: r.documentType.scope,
                isMandatory: r.isMandatory,
            })),
        };
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.productRepo
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .orderBy('product.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.categoryId) {
            qb.andWhere('product.categoryId = :categoryId', {
                categoryId: query.categoryId,
            });
        }
        if (query.isActive !== undefined) {
            qb.andWhere('product.isActive = :isActive', { isActive: query.isActive });
        }
        if (query.showOnWebsite !== undefined) {
            qb.andWhere('product.showOnWebsite = :showOnWebsite', {
                showOnWebsite: query.showOnWebsite,
            });
        }
        if (query.search) {
            qb.andWhere('(product.name ILIKE :q OR product.sku ILIKE :q OR product.hsnCode ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        const productIds = items.map((i) => i.id);
        const stockMap = new Map();
        if (productIds.length > 0) {
            const rows = await this.dataSource
                .createQueryBuilder()
                .select('sm.product_id', 'productId')
                .addSelect('COALESCE(SUM(sm.quantity_delta), 0)', 'qty')
                .from('stock_movements', 'sm')
                .where('sm.product_id IN (:...ids)', { ids: productIds })
                .groupBy('sm.product_id')
                .getRawMany();
            for (const r of rows) {
                stockMap.set(r.productId, Number(r.qty));
            }
        }
        return {
            items: items.map((item) => ({
                ...item,
                reorderLevel: Number(item.reorderLevel),
                defaultUnitCost: item.defaultUnitCost !== null ? Number(item.defaultUnitCost) : null,
                currentStock: stockMap.get(item.id) ?? 0,
            })),
            total,
            page,
            limit,
        };
    }
    async findOne(id) {
        const product = await this.productRepo.findOne({
            where: { id },
            relations: { category: true },
        });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        const requiredDocs = await this.reqDocRepo.find({
            where: { productId: id },
            relations: { documentType: true },
        });
        return {
            ...product,
            reorderLevel: Number(product.reorderLevel),
            defaultUnitCost: product.defaultUnitCost !== null
                ? Number(product.defaultUnitCost)
                : null,
            requiredDocuments: requiredDocs,
        };
    }
    async create(dto, actor) {
        const category = await this.categoryRepo.findOne({
            where: { id: dto.categoryId },
        });
        if (!category) {
            throw new NotFoundException('Category not found');
        }
        const sku = dto.sku.trim().toUpperCase();
        const slug = toSlug(dto.slug ?? dto.name);
        const [skuConflict, slugConflict] = await Promise.all([
            this.productRepo.findOne({ where: { sku } }),
            this.productRepo.findOne({ where: { slug } }),
        ]);
        if (skuConflict) {
            throw new ConflictException(`Product SKU "${sku}" already exists`);
        }
        if (slugConflict) {
            throw new ConflictException(`Product slug "${slug}" already exists`);
        }
        const saved = await this.dataSource.transaction(async (manager) => {
            const pRepo = manager.getRepository(ProductEntity);
            const rRepo = manager.getRepository(ProductRequiredDocumentEntity);
            const created = await pRepo.save(pRepo.create({
                categoryId: dto.categoryId,
                name: dto.name.trim(),
                slug,
                sku,
                hsnCode: dto.hsnCode.trim(),
                unit: dto.unit,
                gradeVariant: dto.gradeVariant?.trim() ?? null,
                description: dto.description?.trim() ?? null,
                specifications: dto.specifications ?? null,
                imageUrl: dto.imageUrl?.trim() ?? null,
                reorderLevel: String(dto.reorderLevel ?? 0),
                defaultUnitCost: dto.defaultUnitCost !== undefined
                    ? String(dto.defaultUnitCost)
                    : null,
                isActive: dto.isActive ?? true,
                showOnWebsite: dto.showOnWebsite ?? true,
            }));
            if (dto.requiredDocumentTypeIds?.length) {
                for (const docTypeId of dto.requiredDocumentTypeIds) {
                    await rRepo.save(rRepo.create({
                        productId: created.id,
                        documentTypeId: docTypeId,
                        isMandatory: true,
                    }));
                }
            }
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'PRODUCT_CREATED',
                entityType: 'PRODUCT',
                entityId: created.id,
                afterData: { sku: created.sku, name: created.name },
            }, manager);
            return created;
        });
        return this.findOne(saved.id);
    }
    async update(id, dto, actor) {
        const product = await this.productRepo.findOne({ where: { id } });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        if (dto.categoryId) {
            const cat = await this.categoryRepo.findOne({
                where: { id: dto.categoryId },
            });
            if (!cat)
                throw new NotFoundException('Category not found');
            product.categoryId = dto.categoryId;
        }
        if (dto.sku !== undefined) {
            const nextSku = dto.sku.trim().toUpperCase();
            const conflict = await this.productRepo.findOne({
                where: { sku: nextSku },
            });
            if (conflict && conflict.id !== id) {
                throw new ConflictException(`Product SKU "${nextSku}" already exists`);
            }
            product.sku = nextSku;
        }
        if (dto.slug !== undefined) {
            const nextSlug = toSlug(dto.slug);
            const conflict = await this.productRepo.findOne({
                where: { slug: nextSlug },
            });
            if (conflict && conflict.id !== id) {
                throw new ConflictException(`Product slug "${nextSlug}" already exists`);
            }
            product.slug = nextSlug;
        }
        if (dto.name !== undefined)
            product.name = dto.name.trim();
        if (dto.hsnCode !== undefined)
            product.hsnCode = dto.hsnCode.trim();
        if (dto.unit !== undefined)
            product.unit = dto.unit;
        if (dto.gradeVariant !== undefined) {
            product.gradeVariant = dto.gradeVariant?.trim() || null;
        }
        if (dto.description !== undefined) {
            product.description = dto.description?.trim() || null;
        }
        if (dto.specifications !== undefined) {
            product.specifications = dto.specifications;
        }
        if (dto.imageUrl !== undefined) {
            product.imageUrl = dto.imageUrl?.trim() || null;
        }
        if (dto.reorderLevel !== undefined) {
            product.reorderLevel = String(dto.reorderLevel);
        }
        if (dto.defaultUnitCost !== undefined) {
            product.defaultUnitCost =
                dto.defaultUnitCost !== null ? String(dto.defaultUnitCost) : null;
        }
        if (dto.isActive !== undefined)
            product.isActive = dto.isActive;
        if (dto.showOnWebsite !== undefined) {
            product.showOnWebsite = dto.showOnWebsite;
        }
        await this.productRepo.save(product);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'PRODUCT_UPDATED',
            entityType: 'PRODUCT',
            entityId: product.id,
            afterData: { sku: product.sku, name: product.name },
        });
        return this.findOne(id);
    }
    async setRequiredDocuments(productId, dto, actor) {
        const product = await this.productRepo.findOne({ where: { id: productId } });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        await this.dataSource.transaction(async (manager) => {
            const rRepo = manager.getRepository(ProductRequiredDocumentEntity);
            await rRepo.delete({ productId });
            for (const rule of dto.rules) {
                await rRepo.save(rRepo.create({
                    productId,
                    documentTypeId: rule.documentTypeId,
                    isMandatory: rule.isMandatory ?? true,
                    conditionRule: rule.conditionRule ?? null,
                }));
            }
            await this.auditService.record({
                actorId: actor.id,
                actorEmail: actor.email,
                action: 'PRODUCT_CHECKLIST_UPDATED',
                entityType: 'PRODUCT',
                entityId: productId,
                afterData: { rulesCount: dto.rules.length },
            }, manager);
        });
        return this.findOne(productId);
    }
    async remove(id, actor) {
        const product = await this.productRepo.findOne({ where: { id } });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        await this.productRepo.softDelete(id);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'PRODUCT_DELETED',
            entityType: 'PRODUCT',
            entityId: id,
        });
        return { deleted: true };
    }
};
ProductsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(ProductEntity)),
    __param(1, InjectRepository(CategoryEntity)),
    __param(2, InjectRepository(ProductRequiredDocumentEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository,
        DataSource,
        AuditService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map
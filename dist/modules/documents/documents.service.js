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
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { ComplianceScope } from '../../common/enums/domain.enums.js';
import { AuditService } from '../audit/audit.service.js';
import { UploadsService } from '../uploads/uploads.service.js';
import { ComplianceDocumentEntity } from './entities/compliance-document.entity.js';
import { ComplianceDocumentTypeEntity } from './entities/compliance-document-type.entity.js';
import { ProductRequiredDocumentEntity } from './entities/product-required-document.entity.js';
let DocumentsService = class DocumentsService {
    docRepo;
    docTypeRepo;
    reqDocRepo;
    uploadsService;
    auditService;
    constructor(docRepo, docTypeRepo, reqDocRepo, uploadsService, auditService) {
        this.docRepo = docRepo;
        this.docTypeRepo = docTypeRepo;
        this.reqDocRepo = reqDocRepo;
        this.uploadsService = uploadsService;
        this.auditService = auditService;
    }
    findTypes() {
        return this.docTypeRepo.find({ order: { scope: 'ASC', name: 'ASC' } });
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 30;
        const qb = this.docRepo
            .createQueryBuilder('doc')
            .leftJoinAndSelect('doc.documentType', 'docType')
            .leftJoinAndSelect('doc.product', 'product')
            .leftJoinAndSelect('doc.shipment', 'shipment')
            .leftJoinAndSelect('doc.uploadedBy', 'user')
            .orderBy('doc.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.productId) {
            qb.andWhere('doc.productId = :productId', { productId: query.productId });
        }
        if (query.shipmentId) {
            qb.andWhere('doc.shipmentId = :shipmentId', {
                shipmentId: query.shipmentId,
            });
        }
        if (query.documentTypeId) {
            qb.andWhere('doc.documentTypeId = :documentTypeId', {
                documentTypeId: query.documentTypeId,
            });
        }
        if (query.search) {
            qb.andWhere('(doc.documentNumber ILIKE :q OR doc.originalFilename ILIKE :q OR docType.name ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return {
            items: items.map((d) => ({
                ...d,
                publicUrl: `/api/v1/uploads/${d.filePath}`,
                uploadedBy: d.uploadedBy
                    ? { id: d.uploadedBy.id, fullName: d.uploadedBy.fullName }
                    : null,
            })),
            total,
            page,
            limit,
        };
    }
    async uploadDocument(dto, file, actor) {
        if (!dto.productId && !dto.shipmentId) {
            throw new BadRequestException('Either productId or shipmentId must be provided');
        }
        const docType = await this.docTypeRepo.findOne({
            where: { id: dto.documentTypeId },
        });
        if (!docType) {
            throw new NotFoundException('Compliance document type not found');
        }
        const savedFile = this.uploadsService.saveFile(file, 'compliance');
        const created = await this.docRepo.save(this.docRepo.create({
            documentTypeId: dto.documentTypeId,
            productId: dto.productId ?? null,
            shipmentId: dto.shipmentId ?? null,
            documentNumber: dto.documentNumber?.trim() ?? null,
            filePath: savedFile.relativePath,
            originalFilename: savedFile.originalFilename,
            mimeType: savedFile.mimeType,
            fileSize: savedFile.fileSize,
            issuedDate: dto.issuedDate ?? null,
            expiryDate: dto.expiryDate ?? null,
            uploadedById: actor.id,
            notes: dto.notes?.trim() ?? null,
        }));
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'COMPLIANCE_DOC_UPLOADED',
            entityType: 'COMPLIANCE_DOCUMENT',
            entityId: created.id,
            afterData: {
                documentTypeCode: docType.code,
                productId: created.productId,
                shipmentId: created.shipmentId,
                expiryDate: created.expiryDate,
            },
        });
        return { ...created, publicUrl: savedFile.publicUrl };
    }
    async remove(id, actor) {
        const doc = await this.docRepo.findOne({ where: { id } });
        if (!doc)
            throw new NotFoundException('Compliance document not found');
        await this.docRepo.softDelete(id);
        await this.auditService.record({
            actorId: actor.id,
            actorEmail: actor.email,
            action: 'COMPLIANCE_DOC_DELETED',
            entityType: 'COMPLIANCE_DOCUMENT',
            entityId: id,
        });
        return { deleted: true };
    }
    async validateShipmentCompliance(order, shipment, manager) {
        const reqRepo = manager
            ? manager.getRepository(ProductRequiredDocumentEntity)
            : this.reqDocRepo;
        const docRepo = manager
            ? manager.getRepository(ComplianceDocumentEntity)
            : this.docRepo;
        const today = new Date().toISOString().slice(0, 10);
        const missingDocuments = [];
        const seenChecks = new Set();
        const totalConsignmentInr = Number(order.totalValue ?? 0);
        for (const item of order.items ?? []) {
            const rules = await reqRepo.find({
                where: { productId: item.productId, isMandatory: true },
                relations: { documentType: true, product: true },
            });
            for (const rule of rules) {
                const key = `${item.productId}:${rule.documentTypeId}`;
                if (seenChecks.has(key))
                    continue;
                seenChecks.add(key);
                if (rule.conditionRule) {
                    const minVal = rule.conditionRule.minConsignmentValueInr;
                    const byValue = minVal !== undefined && totalConsignmentInr > minVal;
                    const byInspection = rule.conditionRule.orBuyerInspectionRequired === true &&
                        shipment.requiresEicInspection === true;
                    if (!byValue && !byInspection) {
                        continue;
                    }
                }
                const scope = rule.documentType.scope;
                const candidates = await docRepo.find({
                    where: scope === ComplianceScope.PRODUCT
                        ? {
                            productId: item.productId,
                            documentTypeId: rule.documentTypeId,
                            deletedAt: IsNull(),
                        }
                        : {
                            shipmentId: shipment.id,
                            documentTypeId: rule.documentTypeId,
                            deletedAt: IsNull(),
                        },
                });
                const validDoc = candidates.find((doc) => !doc.expiryDate || doc.expiryDate >= today);
                if (!validDoc) {
                    const hasExpired = candidates.length > 0;
                    missingDocuments.push({
                        productId: item.productId,
                        productName: item.product?.name ?? rule.product?.name ?? 'Product',
                        documentTypeId: rule.documentTypeId,
                        documentCode: rule.documentType.code,
                        documentName: rule.documentType.name,
                        scope,
                        reason: hasExpired
                            ? `${rule.documentType.name} is expired`
                            : `${rule.documentType.name} is missing`,
                    });
                }
            }
        }
        return {
            isCompliant: missingDocuments.length === 0,
            missingDocuments,
        };
    }
};
DocumentsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(ComplianceDocumentEntity)),
    __param(1, InjectRepository(ComplianceDocumentTypeEntity)),
    __param(2, InjectRepository(ProductRequiredDocumentEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository,
        UploadsService,
        AuditService])
], DocumentsService);
export { DocumentsService };
//# sourceMappingURL=documents.service.js.map
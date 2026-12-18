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
import { DocumentsService } from '../documents/documents.service.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { ShipmentEntity } from './entities/shipment.entity.js';
let ShipmentsService = class ShipmentsService {
    shipmentRepo;
    orderRepo;
    documentsService;
    constructor(shipmentRepo, orderRepo, documentsService) {
        this.shipmentRepo = shipmentRepo;
        this.orderRepo = orderRepo;
        this.documentsService = documentsService;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.shipmentRepo
            .createQueryBuilder('shipment')
            .leftJoinAndSelect('shipment.order', 'order')
            .leftJoinAndSelect('order.buyer', 'buyer')
            .leftJoinAndSelect('order.supplier', 'supplier')
            .orderBy('shipment.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (query.search) {
            qb.andWhere('(order.orderNumber ILIKE :q OR shipment.containerNumber ILIKE :q OR shipment.blNumber ILIKE :q OR shipment.destinationCountry ILIKE :q)', { q: `%${query.search}%` });
        }
        const [items, total] = await qb.getManyAndCount();
        return { items, total, page, limit };
    }
    async findOne(id) {
        const shipment = await this.shipmentRepo.findOne({
            where: { id },
            relations: {
                order: {
                    items: {
                        product: true,
                    },
                },
            },
        });
        if (!shipment)
            throw new NotFoundException('Shipment not found');
        const compliance = await this.documentsService.validateShipmentCompliance(shipment.order, shipment);
        return { ...shipment, compliance };
    }
    async update(id, dto) {
        const shipment = await this.shipmentRepo.findOne({ where: { id } });
        if (!shipment)
            throw new NotFoundException('Shipment not found');
        if (dto.portOfLoading !== undefined) {
            shipment.portOfLoading = dto.portOfLoading?.trim() || null;
        }
        if (dto.portOfDischarge !== undefined) {
            shipment.portOfDischarge = dto.portOfDischarge?.trim() || null;
        }
        if (dto.destinationCountry !== undefined) {
            shipment.destinationCountry = dto.destinationCountry?.trim() || null;
        }
        if (dto.containerNumber !== undefined) {
            shipment.containerNumber = dto.containerNumber?.trim() || null;
        }
        if (dto.blNumber !== undefined) {
            shipment.blNumber = dto.blNumber?.trim() || null;
        }
        if (dto.eta !== undefined)
            shipment.eta = dto.eta;
        if (dto.requiresEicInspection !== undefined) {
            shipment.requiresEicInspection = dto.requiresEicInspection;
        }
        await this.shipmentRepo.save(shipment);
        return this.findOne(id);
    }
};
ShipmentsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(ShipmentEntity)),
    __param(1, InjectRepository(OrderEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        DocumentsService])
], ShipmentsService);
export { ShipmentsService };
//# sourceMappingURL=shipments.service.js.map
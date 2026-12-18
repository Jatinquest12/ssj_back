import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { DocumentsService } from '../documents/documents.service.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { UpdateShipmentDto } from './dto/shipment.dto.js';
import { ShipmentEntity } from './entities/shipment.entity.js';

@Injectable()
export class ShipmentsService {
  constructor(
    @InjectRepository(ShipmentEntity)
    private readonly shipmentRepo: Repository<ShipmentEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
    private readonly documentsService: DocumentsService,
  ) {}

  async findAll(query: PaginationQueryDto) {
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
      qb.andWhere(
        '(order.orderNumber ILIKE :q OR shipment.containerNumber ILIKE :q OR shipment.blNumber ILIKE :q OR shipment.destinationCountry ILIKE :q)',
        { q: `%${query.search}%` },
      );
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async findOne(id: string) {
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
    if (!shipment) throw new NotFoundException('Shipment not found');
    const compliance = await this.documentsService.validateShipmentCompliance(
      shipment.order,
      shipment,
    );
    return { ...shipment, compliance };
  }

  async update(id: string, dto: UpdateShipmentDto) {
    const shipment = await this.shipmentRepo.findOne({ where: { id } });
    if (!shipment) throw new NotFoundException('Shipment not found');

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
    if (dto.eta !== undefined) shipment.eta = dto.eta;
    if (dto.requiresEicInspection !== undefined) {
      shipment.requiresEicInspection = dto.requiresEicInspection;
    }

    await this.shipmentRepo.save(shipment);
    return this.findOne(id);
  }
}

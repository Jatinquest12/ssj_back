import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import type { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { BuyerEntity } from './entities/buyer.entity.js';

@Injectable()
export class BuyersService {
  constructor(
    @InjectRepository(BuyerEntity)
    private readonly buyerRepo: Repository<BuyerEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

  async findAll(query: PaginationQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const qb = this.buyerRepo
      .createQueryBuilder('b')
      .orderBy('b.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (query.search) {
      qb.andWhere(
        '(b.companyName ILIKE :q OR b.contactPerson ILIKE :q OR b.country ILIKE :q)',
        { q: `%${query.search}%` },
      );
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async findOne(id: string) {
    const buyer = await this.buyerRepo.findOne({ where: { id } });
    if (!buyer) throw new NotFoundException('Buyer not found');
    const linkedOrders = await this.orderRepo.find({
      where: { buyerId: id },
      order: { createdAt: 'DESC' },
      take: 25,
    });
    return { ...buyer, linkedOrders };
  }

  create(dto: CreatePartnerDto) {
    return this.buyerRepo.save(
      this.buyerRepo.create({
        companyName: dto.companyName.trim(),
        contactPerson: dto.contactPerson?.trim() ?? null,
        email: dto.email?.trim() ?? null,
        phone: dto.phone?.trim() ?? null,
        country: dto.country.trim(),
        address: dto.address?.trim() ?? null,
        taxId: dto.taxId?.trim() ?? null,
        notes: dto.notes?.trim() ?? null,
        isActive: dto.isActive ?? true,
      }),
    );
  }

  async update(id: string, dto: UpdatePartnerDto) {
    const buyer = await this.buyerRepo.findOne({ where: { id } });
    if (!buyer) throw new NotFoundException('Buyer not found');
    if (dto.companyName !== undefined) buyer.companyName = dto.companyName.trim();
    if (dto.contactPerson !== undefined) buyer.contactPerson = dto.contactPerson?.trim() || null;
    if (dto.email !== undefined) buyer.email = dto.email?.trim() || null;
    if (dto.phone !== undefined) buyer.phone = dto.phone?.trim() || null;
    if (dto.country !== undefined) buyer.country = dto.country.trim();
    if (dto.address !== undefined) buyer.address = dto.address?.trim() || null;
    if (dto.taxId !== undefined) buyer.taxId = dto.taxId?.trim() || null;
    if (dto.notes !== undefined) buyer.notes = dto.notes?.trim() || null;
    if (dto.isActive !== undefined) buyer.isActive = dto.isActive;
    return this.buyerRepo.save(buyer);
  }

  async remove(id: string) {
    const buyer = await this.buyerRepo.findOne({ where: { id } });
    if (!buyer) throw new NotFoundException('Buyer not found');
    await this.buyerRepo.softDelete(id);
    return { deleted: true };
  }
}

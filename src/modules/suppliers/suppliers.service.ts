import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import type { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { SupplierEntity } from './entities/supplier.entity.js';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(SupplierEntity)
    private readonly supplierRepo: Repository<SupplierEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}

  async findAll(query: PaginationQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const qb = this.supplierRepo
      .createQueryBuilder('s')
      .orderBy('s.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (query.search) {
      qb.andWhere(
        '(s.companyName ILIKE :q OR s.contactPerson ILIKE :q OR s.country ILIKE :q)',
        { q: `%${query.search}%` },
      );
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async findOne(id: string) {
    const supplier = await this.supplierRepo.findOne({ where: { id } });
    if (!supplier) throw new NotFoundException('Supplier not found');
    const linkedOrders = await this.orderRepo.find({
      where: { supplierId: id },
      order: { createdAt: 'DESC' },
      take: 25,
    });
    return { ...supplier, linkedOrders };
  }

  create(dto: CreatePartnerDto) {
    return this.supplierRepo.save(
      this.supplierRepo.create({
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
    const supplier = await this.supplierRepo.findOne({ where: { id } });
    if (!supplier) throw new NotFoundException('Supplier not found');
    if (dto.companyName !== undefined) supplier.companyName = dto.companyName.trim();
    if (dto.contactPerson !== undefined) supplier.contactPerson = dto.contactPerson?.trim() || null;
    if (dto.email !== undefined) supplier.email = dto.email?.trim() || null;
    if (dto.phone !== undefined) supplier.phone = dto.phone?.trim() || null;
    if (dto.country !== undefined) supplier.country = dto.country.trim();
    if (dto.address !== undefined) supplier.address = dto.address?.trim() || null;
    if (dto.taxId !== undefined) supplier.taxId = dto.taxId?.trim() || null;
    if (dto.notes !== undefined) supplier.notes = dto.notes?.trim() || null;
    if (dto.isActive !== undefined) supplier.isActive = dto.isActive;
    return this.supplierRepo.save(supplier);
  }

  async remove(id: string) {
    const supplier = await this.supplierRepo.findOne({ where: { id } });
    if (!supplier) throw new NotFoundException('Supplier not found');
    await this.supplierRepo.softDelete(id);
    return { deleted: true };
  }
}

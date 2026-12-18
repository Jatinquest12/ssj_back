import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/warehouse.dto.js';
import { WarehouseEntity } from './entities/warehouse.entity.js';

@Injectable()
export class WarehousesService {
  constructor(
    @InjectRepository(WarehouseEntity)
    private readonly warehouseRepo: Repository<WarehouseEntity>,
  ) {}

  findAll() {
    return this.warehouseRepo.find({
      order: { createdAt: 'ASC' },
    });
  }

  async create(dto: CreateWarehouseDto) {
    const code = dto.code.trim().toUpperCase();
    const existing = await this.warehouseRepo.findOne({ where: { code } });
    if (existing) {
      throw new ConflictException(`Warehouse code "${code}" already exists`);
    }
    return this.warehouseRepo.save(
      this.warehouseRepo.create({
        name: dto.name.trim(),
        code,
        address: dto.address?.trim() ?? null,
        city: dto.city?.trim() ?? null,
        state: dto.state?.trim() ?? null,
        country: dto.country?.trim() || 'India',
        isActive: dto.isActive ?? true,
      }),
    );
  }

  async update(id: string, dto: UpdateWarehouseDto) {
    const warehouse = await this.warehouseRepo.findOne({ where: { id } });
    if (!warehouse) throw new NotFoundException('Warehouse not found');

    if (dto.code !== undefined) {
      const code = dto.code.trim().toUpperCase();
      const conflict = await this.warehouseRepo.findOne({ where: { code } });
      if (conflict && conflict.id !== id) {
        throw new ConflictException(`Warehouse code "${code}" already exists`);
      }
      warehouse.code = code;
    }
    if (dto.name !== undefined) warehouse.name = dto.name.trim();
    if (dto.address !== undefined) {
      warehouse.address = dto.address?.trim() || null;
    }
    if (dto.city !== undefined) warehouse.city = dto.city?.trim() || null;
    if (dto.state !== undefined) warehouse.state = dto.state?.trim() || null;
    if (dto.country !== undefined) warehouse.country = dto.country.trim();
    if (dto.isActive !== undefined) warehouse.isActive = dto.isActive;

    return this.warehouseRepo.save(warehouse);
  }

  async remove(id: string) {
    const warehouse = await this.warehouseRepo.findOne({ where: { id } });
    if (!warehouse) throw new NotFoundException('Warehouse not found');
    await this.warehouseRepo.softDelete(id);
    return { deleted: true };
  }
}

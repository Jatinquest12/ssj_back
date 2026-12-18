import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto.js';
import { CategoryEntity } from './entities/category.entity.js';

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepo: Repository<CategoryEntity>,
  ) {}

  findAll() {
    return this.categoryRepo.find({
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
  }

  async create(dto: CreateCategoryDto) {
    const slug = toSlug(dto.slug ?? dto.name);
    const existing = await this.categoryRepo.findOne({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Category slug "${slug}" already exists`);
    }
    return this.categoryRepo.save(
      this.categoryRepo.create({
        name: dto.name.trim(),
        slug,
        description: dto.description?.trim() ?? null,
        sortOrder: dto.sortOrder ?? 0,
      }),
    );
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const category = await this.categoryRepo.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    if (dto.name !== undefined) category.name = dto.name.trim();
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
    if (dto.sortOrder !== undefined) category.sortOrder = dto.sortOrder;

    return this.categoryRepo.save(category);
  }

  async remove(id: string) {
    const category = await this.categoryRepo.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    await this.categoryRepo.softDelete(id);
    return { deleted: true };
  }
}

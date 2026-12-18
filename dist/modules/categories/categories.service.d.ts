import { Repository } from 'typeorm';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto.js';
import { CategoryEntity } from './entities/category.entity.js';
export declare class CategoriesService {
    private readonly categoryRepo;
    constructor(categoryRepo: Repository<CategoryEntity>);
    findAll(): Promise<CategoryEntity[]>;
    create(dto: CreateCategoryDto): Promise<CategoryEntity>;
    update(id: string, dto: UpdateCategoryDto): Promise<CategoryEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

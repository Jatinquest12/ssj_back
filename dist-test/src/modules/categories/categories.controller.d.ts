import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto.js';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): Promise<import("./entities/category.entity.js").CategoryEntity[]>;
    create(dto: CreateCategoryDto): Promise<import("./entities/category.entity.js").CategoryEntity>;
    update(id: string, dto: UpdateCategoryDto): Promise<import("./entities/category.entity.js").CategoryEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

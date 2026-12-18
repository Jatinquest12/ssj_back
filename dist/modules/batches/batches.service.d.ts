import { Repository } from 'typeorm';
import { ProductEntity } from '../products/entities/product.entity.js';
import { BatchQueryDto, CreateBatchDto, UpdateBatchDto } from './dto/batch.dto.js';
import { BatchEntity } from './entities/batch.entity.js';
export declare class BatchesService {
    private readonly batchRepo;
    private readonly productRepo;
    constructor(batchRepo: Repository<BatchEntity>, productRepo: Repository<ProductEntity>);
    findAll(query: BatchQueryDto): Promise<{
        items: BatchEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    create(dto: CreateBatchDto): Promise<BatchEntity>;
    update(id: string, dto: UpdateBatchDto): Promise<BatchEntity>;
}

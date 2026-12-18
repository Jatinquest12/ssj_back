import { BatchesService } from './batches.service.js';
import { BatchQueryDto, CreateBatchDto, UpdateBatchDto } from './dto/batch.dto.js';
export declare class BatchesController {
    private readonly batchesService;
    constructor(batchesService: BatchesService);
    findAll(query: BatchQueryDto): Promise<{
        items: import("./entities/batch.entity.js").BatchEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    create(dto: CreateBatchDto): Promise<import("./entities/batch.entity.js").BatchEntity>;
    update(id: string, dto: UpdateBatchDto): Promise<import("./entities/batch.entity.js").BatchEntity>;
}

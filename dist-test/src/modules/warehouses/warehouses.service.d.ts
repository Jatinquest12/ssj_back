import { Repository } from 'typeorm';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/warehouse.dto.js';
import { WarehouseEntity } from './entities/warehouse.entity.js';
export declare class WarehousesService {
    private readonly warehouseRepo;
    constructor(warehouseRepo: Repository<WarehouseEntity>);
    findAll(): Promise<WarehouseEntity[]>;
    create(dto: CreateWarehouseDto): Promise<WarehouseEntity>;
    update(id: string, dto: UpdateWarehouseDto): Promise<WarehouseEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

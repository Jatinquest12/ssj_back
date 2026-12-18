import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/warehouse.dto.js';
import { WarehousesService } from './warehouses.service.js';
export declare class WarehousesController {
    private readonly warehousesService;
    constructor(warehousesService: WarehousesService);
    findAll(): Promise<import("./entities/warehouse.entity.js").WarehouseEntity[]>;
    create(dto: CreateWarehouseDto): Promise<import("./entities/warehouse.entity.js").WarehouseEntity>;
    update(id: string, dto: UpdateWarehouseDto): Promise<import("./entities/warehouse.entity.js").WarehouseEntity>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}

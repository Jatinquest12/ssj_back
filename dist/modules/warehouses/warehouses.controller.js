var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/warehouse.dto.js';
import { WarehousesService } from './warehouses.service.js';
let WarehousesController = class WarehousesController {
    warehousesService;
    constructor(warehousesService) {
        this.warehousesService = warehousesService;
    }
    findAll() {
        return this.warehousesService.findAll();
    }
    create(dto) {
        return this.warehousesService.create(dto);
    }
    update(id, dto) {
        return this.warehousesService.update(id, dto);
    }
    remove(id) {
        return this.warehousesService.remove(id);
    }
};
__decorate([
    Get(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List warehouses (Admin & Staff)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "findAll", null);
__decorate([
    Post(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Create warehouse (Admin only)' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateWarehouseDto]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "create", null);
__decorate([
    Patch(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update warehouse (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateWarehouseDto]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Soft delete warehouse (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "remove", null);
WarehousesController = __decorate([
    ApiTags('Warehouses'),
    ApiBearerAuth(),
    Controller('warehouses'),
    __metadata("design:paramtypes", [WarehousesService])
], WarehousesController);
export { WarehousesController };
//# sourceMappingURL=warehouses.controller.js.map
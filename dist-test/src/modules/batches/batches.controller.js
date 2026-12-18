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
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { BatchesService } from './batches.service.js';
import { BatchQueryDto, CreateBatchDto, UpdateBatchDto } from './dto/batch.dto.js';
let BatchesController = class BatchesController {
    batchesService;
    constructor(batchesService) {
        this.batchesService = batchesService;
    }
    findAll(query) {
        return this.batchesService.findAll(query);
    }
    create(dto) {
        return this.batchesService.create(dto);
    }
    update(id, dto) {
        return this.batchesService.update(id, dto);
    }
};
__decorate([
    Get(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List batches/lots (Admin & Staff)' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BatchQueryDto]),
    __metadata("design:returntype", void 0)
], BatchesController.prototype, "findAll", null);
__decorate([
    Post(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Create batch/lot for stock entry (Admin & Staff)' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBatchDto]),
    __metadata("design:returntype", void 0)
], BatchesController.prototype, "create", null);
__decorate([
    Patch(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update batch metadata (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateBatchDto]),
    __metadata("design:returntype", void 0)
], BatchesController.prototype, "update", null);
BatchesController = __decorate([
    ApiTags('Batches'),
    ApiBearerAuth(),
    Controller('batches'),
    __metadata("design:paramtypes", [BatchesService])
], BatchesController);
export { BatchesController };
//# sourceMappingURL=batches.controller.js.map
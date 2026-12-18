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
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CreatePartnerDto, UpdatePartnerDto } from '../../common/dto/partner.dto.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { SuppliersService } from './suppliers.service.js';
let SuppliersController = class SuppliersController {
    suppliersService;
    constructor(suppliersService) {
        this.suppliersService = suppliersService;
    }
    findAll(query) {
        return this.suppliersService.findAll(query);
    }
    findOne(id) {
        return this.suppliersService.findOne(id);
    }
    create(dto) {
        return this.suppliersService.create(dto);
    }
    update(id, dto) {
        return this.suppliersService.update(id, dto);
    }
    remove(id) {
        return this.suppliersService.remove(id);
    }
};
__decorate([
    Get(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List suppliers (Admin & Staff)' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Get supplier with linked orders' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "findOne", null);
__decorate([
    Post(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Create supplier (Admin only)' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreatePartnerDto]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "create", null);
__decorate([
    Patch(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update supplier (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdatePartnerDto]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "update", null);
__decorate([
    Delete(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Soft delete supplier (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "remove", null);
SuppliersController = __decorate([
    ApiTags('Suppliers'),
    ApiBearerAuth(),
    Controller('suppliers'),
    __metadata("design:paramtypes", [SuppliersService])
], SuppliersController);
export { SuppliersController };
//# sourceMappingURL=suppliers.controller.js.map
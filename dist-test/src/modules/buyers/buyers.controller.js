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
import { BuyersService } from './buyers.service.js';
let BuyersController = class BuyersController {
    buyersService;
    constructor(buyersService) {
        this.buyersService = buyersService;
    }
    findAll(query) {
        return this.buyersService.findAll(query);
    }
    findOne(id) {
        return this.buyersService.findOne(id);
    }
    create(dto) {
        return this.buyersService.create(dto);
    }
    update(id, dto) {
        return this.buyersService.update(id, dto);
    }
    remove(id) {
        return this.buyersService.remove(id);
    }
};
__decorate([
    Get(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List buyers (Admin & Staff)' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], BuyersController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Get buyer with linked orders' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BuyersController.prototype, "findOne", null);
__decorate([
    Post(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Create buyer (Admin only)' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreatePartnerDto]),
    __metadata("design:returntype", void 0)
], BuyersController.prototype, "create", null);
__decorate([
    Patch(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update buyer (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdatePartnerDto]),
    __metadata("design:returntype", void 0)
], BuyersController.prototype, "update", null);
__decorate([
    Delete(':id'),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Soft delete buyer (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BuyersController.prototype, "remove", null);
BuyersController = __decorate([
    ApiTags('Buyers'),
    ApiBearerAuth(),
    Controller('buyers'),
    __metadata("design:paramtypes", [BuyersService])
], BuyersController);
export { BuyersController };
//# sourceMappingURL=buyers.controller.js.map
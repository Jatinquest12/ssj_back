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
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Put, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Public } from '../../common/decorators/public.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { CreateProductDto, ProductQueryDto, SetRequiredDocumentsDto, UpdateProductDto, } from './dto/product.dto.js';
import { ProductsService } from './products.service.js';
let ProductsController = class ProductsController {
    productsService;
    constructor(productsService) {
        this.productsService = productsService;
    }
    findPublicList() {
        return this.productsService.findPublicList();
    }
    findPublicBySlug(slug) {
        return this.productsService.findPublicBySlug(slug);
    }
    findAll(query) {
        return this.productsService.findAll(query);
    }
    findOne(id) {
        return this.productsService.findOne(id);
    }
    create(dto, actor) {
        return this.productsService.create(dto, actor);
    }
    update(id, dto, actor) {
        return this.productsService.update(id, dto, actor);
    }
    setRequiredDocuments(id, dto, actor) {
        return this.productsService.setRequiredDocuments(id, dto, actor);
    }
    remove(id, actor) {
        return this.productsService.remove(id, actor);
    }
};
__decorate([
    Get('public'),
    Public(),
    ApiOperation({ summary: 'List public website products' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findPublicList", null);
__decorate([
    Get('public/:slug'),
    Public(),
    ApiOperation({ summary: 'Get single public product by slug' }),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findPublicBySlug", null);
__decorate([
    Get(),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List all products with stock totals (Admin & Staff)' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ProductQueryDto]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Get product details (Admin & Staff)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findOne", null);
__decorate([
    Post(),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Create product (Admin only)' }),
    __param(0, Body()),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateProductDto, Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update product (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __param(2, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateProductDto, Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "update", null);
__decorate([
    Put(':id/required-documents'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Set required compliance checklist for product' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __param(2, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, SetRequiredDocumentsDto, Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "setRequiredDocuments", null);
__decorate([
    Delete(':id'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Soft delete product (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "remove", null);
ProductsController = __decorate([
    ApiTags('Products'),
    Controller('products'),
    __metadata("design:paramtypes", [ProductsService])
], ProductsController);
export { ProductsController };
//# sourceMappingURL=products.controller.js.map
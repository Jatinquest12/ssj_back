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
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { CreateStockMovementDto, CreateStockTransferDto, StockLedgerQueryDto, } from './dto/stock.dto.js';
import { StockService } from './stock.service.js';
let StockController = class StockController {
    stockService;
    constructor(stockService) {
        this.stockService = stockService;
    }
    getDashboard() {
        return this.stockService.getDashboard();
    }
    getSummary() {
        return this.stockService.getStockSummary();
    }
    getLedger(query) {
        return this.stockService.getLedger(query);
    }
    recordMovement(dto, actor) {
        return this.stockService.recordMovement(dto, actor);
    }
    transfer(dto, actor) {
        return this.stockService.transferStock(dto, actor);
    }
};
__decorate([
    Get('dashboard'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Dashboard KPIs, charts, and alerts' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], StockController.prototype, "getDashboard", null);
__decorate([
    Get('summary'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Computed stock summary, batches, and alerts' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], StockController.prototype, "getSummary", null);
__decorate([
    Get('ledger'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Query immutable stock ledger' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [StockLedgerQueryDto]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "getLedger", null);
__decorate([
    Post('movements'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({
        summary: 'Record stock movement (INWARD, OUTWARD, ADJUSTMENT, RETURN)',
    }),
    __param(0, Body()),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateStockMovementDto, Object]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "recordMovement", null);
__decorate([
    Post('transfer'),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'Transfer stock atomically between warehouses' }),
    __param(0, Body()),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateStockTransferDto, Object]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "transfer", null);
StockController = __decorate([
    ApiTags('Stock'),
    ApiBearerAuth(),
    Controller('stock'),
    __metadata("design:paramtypes", [StockService])
], StockController);
export { StockController };
//# sourceMappingURL=stock.controller.js.map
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
import { Controller, Get, Query, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { ReportsService } from './reports.service.js';
let ReportsController = class ReportsController {
    reportsService;
    constructor(reportsService) {
        this.reportsService = reportsService;
    }
    stockSummary() {
        return this.reportsService.getStockSummaryReport();
    }
    stockLedger(productId, fromDate, toDate) {
        return this.reportsService.getStockLedgerReport({
            productId,
            fromDate,
            toDate,
        });
    }
    inwardOutward(productId, fromDate, toDate) {
        return this.reportsService.getInwardOutwardReport({
            productId,
            fromDate,
            toDate,
        });
    }
    async exportExcel(res, type = 'stock-summary', productId, fromDate, toDate) {
        const buffer = await this.reportsService.exportExcel(type, {
            productId,
            fromDate,
            toDate,
        });
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename="ssj-${type}.xlsx"`);
        return res.send(buffer);
    }
    async exportPdf(res, type = 'stock-summary', productId, fromDate, toDate) {
        const buffer = await this.reportsService.exportPdf(type, {
            productId,
            fromDate,
            toDate,
        });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="ssj-${type}.pdf"`);
        return res.send(buffer);
    }
};
__decorate([
    Get('stock-summary'),
    ApiOperation({ summary: 'Stock summary report' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "stockSummary", null);
__decorate([
    Get('stock-ledger'),
    ApiOperation({ summary: 'Stock ledger report by product and date range' }),
    ApiQuery({ name: 'productId', required: false }),
    ApiQuery({ name: 'fromDate', required: false }),
    ApiQuery({ name: 'toDate', required: false }),
    __param(0, Query('productId')),
    __param(1, Query('fromDate')),
    __param(2, Query('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "stockLedger", null);
__decorate([
    Get('inward-outward'),
    ApiOperation({ summary: 'Inward vs outward report by product and date range' }),
    ApiQuery({ name: 'productId', required: false }),
    ApiQuery({ name: 'fromDate', required: false }),
    ApiQuery({ name: 'toDate', required: false }),
    __param(0, Query('productId')),
    __param(1, Query('fromDate')),
    __param(2, Query('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "inwardOutward", null);
__decorate([
    Get('export/excel'),
    ApiOperation({ summary: 'Export report as Excel (.xlsx)' }),
    __param(0, Res()),
    __param(1, Query('type')),
    __param(2, Query('productId')),
    __param(3, Query('fromDate')),
    __param(4, Query('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ReportsController.prototype, "exportExcel", null);
__decorate([
    Get('export/pdf'),
    ApiOperation({ summary: 'Export report as PDF (.pdf)' }),
    __param(0, Res()),
    __param(1, Query('type')),
    __param(2, Query('productId')),
    __param(3, Query('fromDate')),
    __param(4, Query('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ReportsController.prototype, "exportPdf", null);
ReportsController = __decorate([
    ApiTags('Reports'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    Controller('reports'),
    __metadata("design:paramtypes", [ReportsService])
], ReportsController);
export { ReportsController };
//# sourceMappingURL=reports.controller.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import { DataSource } from 'typeorm';
import { StockService } from '../stock/stock.service.js';
let ReportsService = class ReportsService {
    stockService;
    dataSource;
    constructor(stockService, dataSource) {
        this.stockService = stockService;
        this.dataSource = dataSource;
    }
    async getStockSummaryReport() {
        return this.stockService.getStockSummary();
    }
    async getStockLedgerReport(filter) {
        return this.stockService.getLedger({
            page: 1,
            limit: 500,
            productId: filter.productId,
            fromDate: filter.fromDate,
            toDate: filter.toDate,
        });
    }
    async getInwardOutwardReport(filter) {
        const params = [];
        const clauses = [];
        if (filter.productId) {
            params.push(filter.productId);
            clauses.push(`sm.product_id = $${params.length}`);
        }
        if (filter.fromDate) {
            params.push(filter.fromDate);
            clauses.push(`sm.created_at >= $${params.length}::timestamptz`);
        }
        if (filter.toDate) {
            params.push(filter.toDate);
            clauses.push(`sm.created_at <= $${params.length}::timestamptz`);
        }
        const whereClause = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
        const rows = await this.dataSource.query(`
      SELECT
        p.id AS "productId",
        p.name AS "productName",
        p.sku AS "sku",
        p.unit AS "unit",
        COALESCE(SUM(CASE WHEN sm.movement_type IN ('INWARD', 'RETURN', 'TRANSFER_IN') THEN sm.quantity_delta ELSE 0 END), 0)::float AS "totalInward",
        COALESCE(SUM(CASE WHEN sm.movement_type IN ('OUTWARD', 'TRANSFER_OUT') THEN ABS(sm.quantity_delta) ELSE 0 END), 0)::float AS "totalOutward",
        COALESCE(SUM(CASE WHEN sm.movement_type = 'ADJUSTMENT' THEN sm.quantity_delta ELSE 0 END), 0)::float AS "netAdjustment",
        COALESCE(SUM(sm.quantity_delta), 0)::float AS "netChange"
      FROM products p
      LEFT JOIN stock_movements sm ON sm.product_id = p.id ${whereClause ? 'AND ' + clauses.join(' AND ') : ''}
      WHERE p.deleted_at IS NULL
      GROUP BY p.id
      ORDER BY p.name ASC
      `, params);
        return { items: rows };
    }
    async exportExcel(type, filter) {
        const workbook = new ExcelJS.Workbook();
        workbook.creator = 'SSJ GLOBAL LLP';
        workbook.created = new Date();
        const sheet = workbook.addWorksheet('Report');
        if (type === 'stock-summary') {
            const summary = await this.getStockSummaryReport();
            sheet.columns = [
                { header: 'SKU', key: 'sku', width: 16 },
                { header: 'Product Name', key: 'productName', width: 30 },
                { header: 'HSN Code', key: 'hsnCode', width: 14 },
                { header: 'Unit', key: 'unit', width: 10 },
                { header: 'Current Stock', key: 'currentStock', width: 16 },
                { header: 'Reorder Level', key: 'reorderLevel', width: 16 },
                { header: 'Stock Value (INR)', key: 'stockValue', width: 20 },
            ];
            for (const row of summary.products) {
                sheet.addRow(row);
            }
        }
        else if (type === 'stock-ledger') {
            const ledger = await this.getStockLedgerReport(filter);
            sheet.columns = [
                { header: 'Date', key: 'createdAt', width: 22 },
                { header: 'Product', key: 'productName', width: 28 },
                { header: 'Warehouse', key: 'warehouseName', width: 22 },
                { header: 'Batch', key: 'batchNumber', width: 18 },
                { header: 'Type', key: 'movementType', width: 14 },
                { header: 'Qty Delta', key: 'quantityDelta', width: 14 },
                { header: 'User', key: 'user', width: 22 },
                { header: 'Reason', key: 'reason', width: 32 },
            ];
            for (const item of ledger.items) {
                sheet.addRow({
                    ...item,
                    createdAt: new Date(item.createdAt).toISOString(),
                    user: item.performedBy?.fullName ?? '',
                });
            }
        }
        else if (type === 'inward-outward') {
            const io = await this.getInwardOutwardReport(filter);
            sheet.columns = [
                { header: 'SKU', key: 'sku', width: 16 },
                { header: 'Product Name', key: 'productName', width: 30 },
                { header: 'Unit', key: 'unit', width: 10 },
                { header: 'Total Inward', key: 'totalInward', width: 16 },
                { header: 'Total Outward', key: 'totalOutward', width: 16 },
                { header: 'Net Adjustment', key: 'netAdjustment', width: 16 },
                { header: 'Net Change', key: 'netChange', width: 16 },
            ];
            for (const row of io.items) {
                sheet.addRow(row);
            }
        }
        else {
            throw new BadRequestException('Unsupported report type');
        }
        sheet.getRow(1).font = { bold: true };
        const buffer = await workbook.xlsx.writeBuffer();
        return Buffer.from(buffer);
    }
    async exportPdf(type, filter) {
        const doc = new PDFDocument({ margin: 40, size: 'A4' });
        const chunks = [];
        doc.on('data', (c) => chunks.push(c));
        const done = new Promise((resolve, reject) => {
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);
        });
        doc.fontSize(18).fillColor('#14213d').text('SSJ GLOBAL LLP', { align: 'left' });
        doc
            .fontSize(11)
            .fillColor('#666666')
            .text(`Report: ${type.toUpperCase()} | Generated: ${new Date().toISOString()}`);
        doc.moveDown(1);
        doc.fillColor('#111111').fontSize(10);
        if (type === 'stock-summary') {
            const summary = await this.getStockSummaryReport();
            doc.text(`Total Stock Value (${summary.currency}): ${summary.totalStockValue.toLocaleString('en-IN')}`);
            doc.moveDown(0.5);
            for (const p of summary.products) {
                doc.text(`${p.sku} | ${p.productName} | Stock: ${p.currentStock} ${p.unit} | Reorder: ${p.reorderLevel} | Value: ${p.stockValue}`);
            }
        }
        else if (type === 'stock-ledger') {
            const ledger = await this.getStockLedgerReport(filter);
            for (const m of ledger.items) {
                doc.text(`${new Date(m.createdAt).toISOString().slice(0, 16)} | ${m.productName} | ${m.batchNumber} | ${m.movementType} ${m.quantityDelta} | ${m.performedBy?.fullName ?? ''}`);
            }
        }
        else if (type === 'inward-outward') {
            const io = await this.getInwardOutwardReport(filter);
            for (const r of io.items) {
                doc.text(`${r.sku} | ${r.productName} (${r.unit}) | Inward: ${r.totalInward} | Outward: ${r.totalOutward} | Net: ${r.netChange}`);
            }
        }
        else {
            throw new BadRequestException('Unsupported report type');
        }
        doc.end();
        return done;
    }
};
ReportsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [StockService,
        DataSource])
], ReportsService);
export { ReportsService };
//# sourceMappingURL=reports.service.js.map
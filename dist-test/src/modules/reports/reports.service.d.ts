import { DataSource } from 'typeorm';
import { StockService } from '../stock/stock.service.js';
export type ReportType = 'stock-summary' | 'stock-ledger' | 'inward-outward';
export interface ReportFilter {
    productId?: string;
    fromDate?: string;
    toDate?: string;
}
export declare class ReportsService {
    private readonly stockService;
    private readonly dataSource;
    constructor(stockService: StockService, dataSource: DataSource);
    getStockSummaryReport(): Promise<{
        totalStockValue: number;
        currency: string;
        products: any;
        batchBreakdown: any;
        lowStockAlerts: any;
        expiringBatches: any;
    }>;
    getStockLedgerReport(filter: ReportFilter): Promise<{
        items: {
            id: string;
            productId: string;
            productName: string;
            sku: string;
            unit: import("../../common/enums/domain.enums.js").ProductUnit;
            warehouseId: string;
            warehouseName: string;
            batchId: string;
            batchNumber: string;
            movementType: import("../../common/enums/domain.enums.js").MovementType;
            quantityDelta: number;
            unitCost: number | null;
            referenceType: import("../../common/enums/domain.enums.js").MovementReferenceType;
            referenceId: string | null;
            transferGroupId: string | null;
            reason: string | null;
            performedBy: {
                id: string;
                fullName: string;
                email: string;
            } | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    getInwardOutwardReport(filter: ReportFilter): Promise<{
        items: any;
    }>;
    exportExcel(type: ReportType, filter: ReportFilter): Promise<Buffer>;
    exportPdf(type: ReportType, filter: ReportFilter): Promise<Buffer>;
}

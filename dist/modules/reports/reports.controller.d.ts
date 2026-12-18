import type { Response } from 'express';
import { ReportsService, type ReportType } from './reports.service.js';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    stockSummary(): Promise<{
        totalStockValue: number;
        currency: string;
        products: any;
        batchBreakdown: any;
        lowStockAlerts: any;
        expiringBatches: any;
    }>;
    stockLedger(productId?: string, fromDate?: string, toDate?: string): Promise<{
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
    inwardOutward(productId?: string, fromDate?: string, toDate?: string): Promise<{
        items: any;
    }>;
    exportExcel(res: Response, type?: ReportType, productId?: string, fromDate?: string, toDate?: string): Promise<Response<any, Record<string, any>>>;
    exportPdf(res: Response, type?: ReportType, productId?: string, fromDate?: string, toDate?: string): Promise<Response<any, Record<string, any>>>;
}

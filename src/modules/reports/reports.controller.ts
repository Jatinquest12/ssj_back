import { Controller, Get, Query, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { ReportsService, type ReportType } from './reports.service.js';

@ApiTags('Reports')
@ApiBearerAuth()
@Roles(UserRole.ADMIN, UserRole.STAFF)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('stock-summary')
  @ApiOperation({ summary: 'Stock summary report' })
  stockSummary() {
    return this.reportsService.getStockSummaryReport();
  }

  @Get('stock-ledger')
  @ApiOperation({ summary: 'Stock ledger report by product and date range' })
  @ApiQuery({ name: 'productId', required: false })
  @ApiQuery({ name: 'fromDate', required: false })
  @ApiQuery({ name: 'toDate', required: false })
  stockLedger(
    @Query('productId') productId?: string,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.reportsService.getStockLedgerReport({
      productId,
      fromDate,
      toDate,
    });
  }

  @Get('inward-outward')
  @ApiOperation({ summary: 'Inward vs outward report by product and date range' })
  @ApiQuery({ name: 'productId', required: false })
  @ApiQuery({ name: 'fromDate', required: false })
  @ApiQuery({ name: 'toDate', required: false })
  inwardOutward(
    @Query('productId') productId?: string,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.reportsService.getInwardOutwardReport({
      productId,
      fromDate,
      toDate,
    });
  }

  @Get('export/excel')
  @ApiOperation({ summary: 'Export report as Excel (.xlsx)' })
  async exportExcel(
    @Res() res: Response,
    @Query('type') type: ReportType = 'stock-summary',
    @Query('productId') productId?: string,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    const buffer = await this.reportsService.exportExcel(type, {
      productId,
      fromDate,
      toDate,
    });
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="ssj-${type}.xlsx"`,
    );
    return res.send(buffer);
  }

  @Get('export/pdf')
  @ApiOperation({ summary: 'Export report as PDF (.pdf)' })
  async exportPdf(
    @Res() res: Response,
    @Query('type') type: ReportType = 'stock-summary',
    @Query('productId') productId?: string,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    const buffer = await this.reportsService.exportPdf(type, {
      productId,
      fromDate,
      toDate,
    });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="ssj-${type}.pdf"`,
    );
    return res.send(buffer);
  }
}

import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import {
  CreateStockMovementDto,
  CreateStockTransferDto,
  StockLedgerQueryDto,
} from './dto/stock.dto.js';
import { StockService } from './stock.service.js';

@ApiTags('Stock')
@ApiBearerAuth()
@Controller('stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Get('dashboard')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'Dashboard KPIs, charts, and alerts' })
  getDashboard() {
    return this.stockService.getDashboard();
  }

  @Get('summary')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'Computed stock summary, batches, and alerts' })
  getSummary() {
    return this.stockService.getStockSummary();
  }

  @Get('ledger')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'Query immutable stock ledger' })
  getLedger(@Query() query: StockLedgerQueryDto) {
    return this.stockService.getLedger(query);
  }

  @Post('movements')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({
    summary: 'Record stock movement (INWARD, OUTWARD, ADJUSTMENT, RETURN)',
  })
  recordMovement(
    @Body() dto: CreateStockMovementDto,
    @CurrentUser() actor: AuthUser,
  ) {
    return this.stockService.recordMovement(dto, actor);
  }

  @Post('transfer')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'Transfer stock atomically between warehouses' })
  transfer(
    @Body() dto: CreateStockTransferDto,
    @CurrentUser() actor: AuthUser,
  ) {
    return this.stockService.transferStock(dto, actor);
  }
}

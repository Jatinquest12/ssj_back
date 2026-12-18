import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  NotEquals,
  ValidateIf,
} from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import {
  MovementReferenceType,
  MovementType,
} from '../../../common/enums/domain.enums.js';

export class StockLedgerQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  productId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  warehouseId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  batchId?: string;

  @ApiPropertyOptional({ enum: MovementType })
  @IsOptional()
  @IsEnum(MovementType)
  movementType?: MovementType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  toDate?: string;
}

export class CreateStockMovementDto {
  @ApiProperty()
  @IsUUID()
  productId: string;

  @ApiProperty()
  @IsUUID()
  warehouseId: string;

  @ApiProperty()
  @IsUUID()
  batchId: string;

  @ApiProperty({
    enum: [
      MovementType.INWARD,
      MovementType.OUTWARD,
      MovementType.ADJUSTMENT,
      MovementType.RETURN,
    ],
  })
  @IsEnum(MovementType)
  movementType: MovementType;

  @ApiProperty({
    description:
      'Positive quantity for INWARD/OUTWARD/RETURN; signed non-zero delta for ADJUSTMENT',
  })
  @Type(() => Number)
  @IsNumber()
  @NotEquals(0)
  quantity: number;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  unitCost?: number;

  @ApiPropertyOptional({
    enum: MovementReferenceType,
    default: MovementReferenceType.MANUAL,
  })
  @IsOptional()
  @IsEnum(MovementReferenceType)
  referenceType?: MovementReferenceType = MovementReferenceType.MANUAL;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  referenceId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  reason?: string;
}

export class CreateStockTransferDto {
  @ApiProperty()
  @IsUUID()
  productId: string;

  @ApiProperty()
  @IsUUID()
  batchId: string;

  @ApiProperty()
  @IsUUID()
  sourceWarehouseId: string;

  @ApiProperty()
  @IsUUID()
  destinationWarehouseId: string;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  @ValidateIf((o) => o.quantity !== undefined)
  quantity: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  reason?: string;
}

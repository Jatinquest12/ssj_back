import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  MinLength,
} from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { EnquiryStatus, OrderType } from '../../../common/enums/domain.enums.js';

export class EnquiryQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: EnquiryStatus })
  @IsOptional()
  @IsEnum(EnquiryStatus)
  status?: EnquiryStatus;
}

export class CreateEnquiryDto {
  @ApiProperty({ example: 'Elena Rostova' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 'EuroFoods GmbH' })
  @IsString()
  @MinLength(2)
  company: string;

  @ApiProperty({ example: 'Germany' })
  @IsString()
  @MinLength(2)
  country: string;

  @ApiProperty({ example: 'procurement@eurofoods.example' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+49 30 123456' })
  @IsString()
  @MinLength(7)
  phone: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  productId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  productName?: string;

  @ApiProperty({ example: '20 MT' })
  @IsString()
  @MinLength(1)
  quantity: string;

  @ApiProperty({ example: 'Please share CIF Hamburg quote and COA.' })
  @IsString()
  @MinLength(5)
  message: string;

  @ApiPropertyOptional({ description: 'Honeypot anti-spam field; must remain empty' })
  @IsOptional()
  @IsString()
  website?: string;
}

export class UpdateEnquiryDto {
  @ApiPropertyOptional({ enum: EnquiryStatus })
  @IsOptional()
  @IsEnum(EnquiryStatus)
  status?: EnquiryStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  internalNotes?: string;
}

export class ConvertEnquiryToOrderDto {
  @ApiProperty()
  @IsUUID()
  warehouseId: string;

  @ApiProperty()
  @IsUUID()
  productId: string;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  @Min(0.001)
  quantity: number;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  unitPrice?: number = 0;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  buyerId?: string;

  @ApiPropertyOptional({ enum: OrderType, default: OrderType.EXPORT })
  @IsOptional()
  @IsEnum(OrderType)
  orderType?: OrderType = OrderType.EXPORT;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}

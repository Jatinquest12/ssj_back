import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsOptional, IsString } from 'class-validator';

export class UpdateShipmentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  portOfLoading?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  portOfDischarge?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  destinationCountry?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  containerNumber?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  blNumber?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  eta?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  requiresEicInspection?: boolean;
}

import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Public } from '../../common/decorators/public.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import {
  ConvertEnquiryToOrderDto,
  CreateEnquiryDto,
  EnquiryQueryDto,
  UpdateEnquiryDto,
} from './dto/enquiry.dto.js';
import { EnquiriesService } from './enquiries.service.js';

@ApiTags('Enquiries')
@Controller('enquiries')
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  @Public()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: 'Submit public trade enquiry (rate-limited)' })
  submitPublic(@Body() dto: CreateEnquiryDto, @Req() req: Request) {
    return this.enquiriesService.submitPublic(dto, req.ip);
  }

  @Get()
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'List enquiries inbox (Admin & Staff)' })
  findAll(@Query() query: EnquiryQueryDto) {
    return this.enquiriesService.findAll(query);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update enquiry status or notes (Admin only)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEnquiryDto,
    @CurrentUser() actor: AuthUser,
  ) {
    return this.enquiriesService.update(id, dto, actor);
  }

  @Post(':id/convert-to-order')
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Convert enquiry into an order (Admin only)' })
  convertToOrder(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ConvertEnquiryToOrderDto,
    @CurrentUser() actor: AuthUser,
  ) {
    return this.enquiriesService.convertToOrder(id, dto, actor);
  }
}

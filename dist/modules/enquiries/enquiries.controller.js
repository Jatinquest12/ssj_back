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
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query, Req, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Public } from '../../common/decorators/public.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { ConvertEnquiryToOrderDto, CreateEnquiryDto, EnquiryQueryDto, UpdateEnquiryDto, } from './dto/enquiry.dto.js';
import { EnquiriesService } from './enquiries.service.js';
let EnquiriesController = class EnquiriesController {
    enquiriesService;
    constructor(enquiriesService) {
        this.enquiriesService = enquiriesService;
    }
    submitPublic(dto, req) {
        return this.enquiriesService.submitPublic(dto, req.ip);
    }
    findAll(query) {
        return this.enquiriesService.findAll(query);
    }
    update(id, dto, actor) {
        return this.enquiriesService.update(id, dto, actor);
    }
    convertToOrder(id, dto, actor) {
        return this.enquiriesService.convertToOrder(id, dto, actor);
    }
};
__decorate([
    Post(),
    Public(),
    Throttle({ default: { limit: 5, ttl: 60000 } }),
    ApiOperation({ summary: 'Submit public trade enquiry (rate-limited)' }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateEnquiryDto, Object]),
    __metadata("design:returntype", void 0)
], EnquiriesController.prototype, "submitPublic", null);
__decorate([
    Get(),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN, UserRole.STAFF),
    ApiOperation({ summary: 'List enquiries inbox (Admin & Staff)' }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EnquiryQueryDto]),
    __metadata("design:returntype", void 0)
], EnquiriesController.prototype, "findAll", null);
__decorate([
    Patch(':id'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Update enquiry status or notes (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __param(2, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateEnquiryDto, Object]),
    __metadata("design:returntype", void 0)
], EnquiriesController.prototype, "update", null);
__decorate([
    Post(':id/convert-to-order'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    ApiOperation({ summary: 'Convert enquiry into an order (Admin only)' }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __param(2, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, ConvertEnquiryToOrderDto, Object]),
    __metadata("design:returntype", void 0)
], EnquiriesController.prototype, "convertToOrder", null);
EnquiriesController = __decorate([
    ApiTags('Enquiries'),
    Controller('enquiries'),
    __metadata("design:paramtypes", [EnquiriesService])
], EnquiriesController);
export { EnquiriesController };
//# sourceMappingURL=enquiries.controller.js.map
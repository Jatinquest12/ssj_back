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
import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import { AuditService } from './audit.service.js';
let AuditController = class AuditController {
    auditService;
    constructor(auditService) {
        this.auditService = auditService;
    }
    findAll(query, action, entityType) {
        return this.auditService.findAll({ ...query, action, entityType });
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List audit logs (Admin only)' }),
    ApiQuery({ name: 'action', required: false }),
    ApiQuery({ name: 'entityType', required: false }),
    __param(0, Query()),
    __param(1, Query('action')),
    __param(2, Query('entityType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto, String, String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "findAll", null);
AuditController = __decorate([
    ApiTags('Audit'),
    ApiBearerAuth(),
    Roles(UserRole.ADMIN),
    Controller('audit'),
    __metadata("design:paramtypes", [AuditService])
], AuditController);
export { AuditController };
//# sourceMappingURL=audit.controller.js.map
import { Body, Controller, Get, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Public } from '../../common/decorators/public.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRole } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { UpdateSettingsDto } from './dto/settings.dto.js';
import { SettingsService } from './settings.service.js';

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('public')
  @Public()
  @ApiOperation({ summary: 'Get public company profile & registration details' })
  getPublic() {
    return this.settingsService.getPublicSettings();
  }

  @Get()
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @ApiOperation({ summary: 'Get full company settings (Admin & Staff)' })
  getAdmin() {
    return this.settingsService.getOrCreate();
  }

  @Patch()
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update company settings (Admin only)' })
  update(@Body() dto: UpdateSettingsDto, @CurrentUser() actor: AuthUser) {
    return this.settingsService.update(dto, actor);
  }
}

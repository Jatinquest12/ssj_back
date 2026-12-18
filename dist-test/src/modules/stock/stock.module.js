var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SettingsModule } from '../settings/settings.module.js';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
import { StockController } from './stock.controller.js';
import { StockService } from './stock.service.js';
let StockModule = class StockModule {
};
StockModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([StockMovementEntity]), SettingsModule],
        controllers: [StockController],
        providers: [StockService],
        exports: [StockService],
    })
], StockModule);
export { StockModule };
//# sourceMappingURL=stock.module.js.map
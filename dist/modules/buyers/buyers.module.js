var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { BuyersController } from './buyers.controller.js';
import { BuyersService } from './buyers.service.js';
import { BuyerEntity } from './entities/buyer.entity.js';
let BuyersModule = class BuyersModule {
};
BuyersModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([BuyerEntity, OrderEntity])],
        controllers: [BuyersController],
        providers: [BuyersService],
        exports: [BuyersService],
    })
], BuyersModule);
export { BuyersModule };
//# sourceMappingURL=buyers.module.js.map
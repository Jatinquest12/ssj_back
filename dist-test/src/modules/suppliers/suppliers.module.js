var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from '../orders/entities/order.entity.js';
import { SupplierEntity } from './entities/supplier.entity.js';
import { SuppliersController } from './suppliers.controller.js';
import { SuppliersService } from './suppliers.service.js';
let SuppliersModule = class SuppliersModule {
};
SuppliersModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([SupplierEntity, OrderEntity])],
        controllers: [SuppliersController],
        providers: [SuppliersService],
        exports: [SuppliersService],
    })
], SuppliersModule);
export { SuppliersModule };
//# sourceMappingURL=suppliers.module.js.map
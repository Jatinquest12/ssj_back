var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BuyerEntity } from '../buyers/entities/buyer.entity.js';
import { OrdersModule } from '../orders/orders.module.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsModule } from '../settings/settings.module.js';
import { EnquiriesController } from './enquiries.controller.js';
import { EnquiriesService } from './enquiries.service.js';
import { EnquiryEntity } from './entities/enquiry.entity.js';
let EnquiriesModule = class EnquiriesModule {
};
EnquiriesModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forFeature([EnquiryEntity, ProductEntity, BuyerEntity]),
            OrdersModule,
            SettingsModule,
        ],
        controllers: [EnquiriesController],
        providers: [EnquiriesService],
        exports: [EnquiriesService],
    })
], EnquiriesModule);
export { EnquiriesModule };
//# sourceMappingURL=enquiries.module.js.map
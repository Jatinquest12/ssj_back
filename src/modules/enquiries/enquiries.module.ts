import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BuyerEntity } from '../buyers/entities/buyer.entity.js';
import { OrdersModule } from '../orders/orders.module.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsModule } from '../settings/settings.module.js';
import { EnquiriesController } from './enquiries.controller.js';
import { EnquiriesService } from './enquiries.service.js';
import { EnquiryEntity } from './entities/enquiry.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([EnquiryEntity, ProductEntity, BuyerEntity]),
    OrdersModule,
    SettingsModule,
  ],
  controllers: [EnquiriesController],
  providers: [EnquiriesService],
  exports: [EnquiriesService],
})
export class EnquiriesModule {}

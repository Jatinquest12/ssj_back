import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard.js';
import { RolesGuard } from './common/guards/roles.guard.js';
import { ALL_ENTITIES } from './database/entities.js';
import { AuditModule } from './modules/audit/audit.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { BatchesModule } from './modules/batches/batches.module.js';
import { BuyersModule } from './modules/buyers/buyers.module.js';
import { CategoriesModule } from './modules/categories/categories.module.js';
import { DocumentsModule } from './modules/documents/documents.module.js';
import { EnquiriesModule } from './modules/enquiries/enquiries.module.js';
import { MailModule } from './modules/mail/mail.module.js';
import { OrdersModule } from './modules/orders/orders.module.js';
import { ProductsModule } from './modules/products/products.module.js';
import { ReportsModule } from './modules/reports/reports.module.js';
import { SettingsModule } from './modules/settings/settings.module.js';
import { ShipmentsModule } from './modules/shipments/shipments.module.js';
import { StockModule } from './modules/stock/stock.module.js';
import { SuppliersModule } from './modules/suppliers/suppliers.module.js';
import { UploadsModule } from './modules/uploads/uploads.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { WarehousesModule } from './modules/warehouses/warehouses.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local'],
    }),
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'ssj-backend',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        // Prefer process.env — Render injects env vars there at runtime.
        const url = (
          process.env.DATABASE_URL ??
          config.get<string>('DATABASE_URL') ??
          ''
        ).trim();
        const isProd =
          (process.env.NODE_ENV ?? config.get<string>('NODE_ENV')) ===
          'production';

        let dbHost = '(missing)';
        try {
          if (url) dbHost = new URL(url).hostname || '(empty host)';
        } catch {
          dbHost = '(invalid URL)';
        }
        console.log(
          `[db] booting with host=${dbHost} envSet=${Boolean(process.env.DATABASE_URL)}`,
        );

        if (!url) {
          throw new Error(
            'DATABASE_URL is missing. On Render, set Environment → DATABASE_URL to your Neon connection string, then Manual Deploy.',
          );
        }

        if (isProd && /127\.0\.0\.1|localhost/i.test(url)) {
          throw new Error(
            `DATABASE_URL points to localhost (${dbHost}). Use your Neon URL on Render (ep-....neon.tech).`,
          );
        }

        const needsSsl =
          /neon\.tech/i.test(url) ||
          /sslmode=require/i.test(url) ||
          isProd;

        return {
          type: 'postgres' as const,
          url,
          entities: ALL_ENTITIES,
          synchronize: false,
          ssl: needsSsl ? { rejectUnauthorized: false } : false,
        };
      },
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 120,
      },
    ]),
    AuditModule,
    MailModule,
    UploadsModule,
    AuthModule,
    UsersModule,
    SettingsModule,
    CategoriesModule,
    ProductsModule,
    WarehousesModule,
    BatchesModule,
    StockModule,
    SuppliersModule,
    BuyersModule,
    DocumentsModule,
    OrdersModule,
    ShipmentsModule,
    EnquiriesModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}

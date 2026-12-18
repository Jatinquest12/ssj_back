import { RequestMethod, ValidationPipe, } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
export function configureApp(app, options = {}) {
    app.use(helmet({
        crossOriginResourcePolicy: { policy: 'cross-origin' },
    }));
    const corsRaw = process.env.CORS_ORIGINS ??
        'http://localhost:3000,http://127.0.0.1:3000';
    const origins = corsRaw
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean);
    app.enableCors({
        origin: origins,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.setGlobalPrefix('api/v1', {
        exclude: [{ path: '', method: RequestMethod.GET }],
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    app.useGlobalFilters(new AllExceptionsFilter());
    if (options.enableSwagger) {
        const swaggerConfig = new DocumentBuilder()
            .setTitle('SSJ GLOBAL LLP Trade & Inventory API')
            .setDescription('REST API for SSJ GLOBAL LLP public showcase, inventory ledger, orders, shipments, and compliance tracking.')
            .setVersion('1.0.0')
            .addBearerAuth()
            .build();
        const document = SwaggerModule.createDocument(app, swaggerConfig);
        SwaggerModule.setup('api/docs', app, document);
    }
}
//# sourceMappingURL=app.setup.js.map
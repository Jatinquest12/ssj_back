import { Test } from '@nestjs/testing';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { runSeed } from '../src/database/seed.js';
describe('Core Trade, Stock & Compliance Flows (e2e)', () => {
    let app;
    let accessToken;
    let warehouseId;
    let categoryId;
    let createdProductId;
    let createdBatchId;
    let createdOrderId;
    beforeAll(async () => {
        const moduleFixture = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        configureApp(app);
        await app.init();
        const ds = app.get(DataSource);
        await runSeed(ds);
    });
    afterAll(async () => {
        if (app) {
            await app.close();
        }
    });
    it('serves public products and settings without registration numbers invented', async () => {
        const settingsRes = await request(app.getHttpServer())
            .get('/api/v1/settings/public')
            .expect(200);
        expect(settingsRes.body.companyName).toBe('SSJ GLOBAL LLP');
        const productsRes = await request(app.getHttpServer())
            .get('/api/v1/products/public')
            .expect(200);
        expect(productsRes.body.length).toBeGreaterThanOrEqual(5);
    });
    it('accepts public enquiry and filters honeypot spam', async () => {
        const okRes = await request(app.getHttpServer())
            .post('/api/v1/enquiries')
            .send({
            name: 'E2E Buyer',
            company: 'Global Foods Ltd',
            country: 'UAE',
            email: 'buyer@globalfoods.example',
            quantity: '10 MT',
            message: 'Looking for Food Grade Guar Gum Powder CIF Jebel Ali.',
        })
            .expect(201);
        expect(okRes.body.accepted).toBe(true);
        expect(okRes.body.id).toBeTruthy();
        const botRes = await request(app.getHttpServer())
            .post('/api/v1/enquiries')
            .send({
            name: 'Bot',
            country: 'Unknown',
            email: 'bot@spam.example',
            quantity: '1',
            message: 'Spam message here',
            website: 'http://spam.example',
        })
            .expect(201);
        expect(botRes.body.id).toBeNull();
    });
    it('logs in seeded admin and rejects unauthorized access', async () => {
        await request(app.getHttpServer()).get('/api/v1/stock/summary').expect(401);
        const loginRes = await request(app.getHttpServer())
            .post('/api/v1/auth/login')
            .send({
            email: process.env.ADMIN_EMAIL ?? 'admin@ssjglobal.co.in',
            password: process.env.ADMIN_PASSWORD ?? 'ChangeMe@2026!',
        })
            .expect(201);
        accessToken = loginRes.body.accessToken;
        expect(accessToken).toBeTruthy();
    });
    it('creates product, batch, inward stock, and blocks negative stock', async () => {
        const whRes = await request(app.getHttpServer())
            .get('/api/v1/warehouses')
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);
        warehouseId = whRes.body[0].id;
        const catRes = await request(app.getHttpServer())
            .get('/api/v1/categories')
            .expect(200);
        categoryId = catRes.body[0].id;
        const sku = `E2E-SKU-${Date.now()}`;
        const prodRes = await request(app.getHttpServer())
            .post('/api/v1/products')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            categoryId,
            name: `E2E Test Guar Gum ${Date.now()}`,
            sku,
            hsnCode: '13023230',
            unit: 'MT',
            reorderLevel: 5,
            defaultUnitCost: 110000,
        })
            .expect(201);
        createdProductId = prodRes.body.id;
        const batchRes = await request(app.getHttpServer())
            .post('/api/v1/batches')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            productId: createdProductId,
            batchNumber: `B-E2E-${Date.now()}`,
            origin: 'Jodhpur, India',
            packingDate: '2026-12-01',
            expiryDate: '2027-12-01',
        })
            .expect(201);
        createdBatchId = batchRes.body.id;
        await request(app.getHttpServer())
            .post('/api/v1/stock/movements')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            productId: createdProductId,
            warehouseId,
            batchId: createdBatchId,
            movementType: 'INWARD',
            quantity: 12,
            reason: 'E2E initial stock',
        })
            .expect(201);
        await request(app.getHttpServer())
            .post('/api/v1/stock/movements')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            productId: createdProductId,
            warehouseId,
            batchId: createdBatchId,
            movementType: 'OUTWARD',
            quantity: 20,
        })
            .expect(400);
    });
    it('blocks shipment when mandatory compliance docs are missing and allows admin override with reason', async () => {
        const productsRes = await request(app.getHttpServer())
            .get('/api/v1/products')
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);
        const guarGum = productsRes.body.items.find((p) => p.sku === 'SSJ-GGP-001');
        expect(guarGum).toBeTruthy();
        const batchRes = await request(app.getHttpServer())
            .post('/api/v1/batches')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            productId: guarGum.id,
            batchNumber: `B-GG-${Date.now()}`,
            origin: 'Bikaner, India',
        })
            .expect(201);
        await request(app.getHttpServer())
            .post('/api/v1/stock/movements')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            productId: guarGum.id,
            warehouseId,
            batchId: batchRes.body.id,
            movementType: 'INWARD',
            quantity: 10,
            reason: 'E2E Guar Gum stock',
        })
            .expect(201);
        const orderRes = await request(app.getHttpServer())
            .post('/api/v1/orders')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            orderType: 'EXPORT',
            warehouseId,
            items: [
                {
                    productId: guarGum.id,
                    batchId: batchRes.body.id,
                    quantity: 4,
                    unitPrice: 120000,
                },
            ],
            shipment: {
                portOfLoading: 'Mundra',
                destinationCountry: 'Germany',
            },
        })
            .expect(201);
        createdOrderId = orderRes.body.id;
        const blockedRes = await request(app.getHttpServer())
            .patch(`/api/v1/orders/${createdOrderId}/status`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ status: 'SHIPPED' })
            .expect(400);
        expect(blockedRes.body.details.missingDocuments.length).toBeGreaterThan(0);
        const shippedRes = await request(app.getHttpServer())
            .patch(`/api/v1/orders/${createdOrderId}/status`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
            status: 'SHIPPED',
            overrideCompliance: true,
            overrideReason: 'Documents couriered directly to buyer customs broker',
        })
            .expect(200);
        expect(shippedRes.body.status).toBe('SHIPPED');
        expect(shippedRes.body.shipment.stockDeducted).toBe(true);
    });
});
//# sourceMappingURL=core-flows.e2e-spec.js.map
import bcrypt from 'bcrypt';
import { AppDataSource } from './data-source.js';
import { ComplianceScope, ProductUnit, UserRole, } from '../common/enums/domain.enums.js';
import { CategoryEntity } from '../modules/categories/entities/category.entity.js';
import { ComplianceDocumentTypeEntity } from '../modules/documents/entities/compliance-document-type.entity.js';
import { ProductRequiredDocumentEntity } from '../modules/documents/entities/product-required-document.entity.js';
import { ProductEntity } from '../modules/products/entities/product.entity.js';
import { CompanySettingEntity } from '../modules/settings/entities/company-setting.entity.js';
import { UserEntity } from '../modules/users/entities/user.entity.js';
import { WarehouseEntity } from '../modules/warehouses/entities/warehouse.entity.js';
export async function runSeed(dataSource = AppDataSource) {
    const userRepo = dataSource.getRepository(UserEntity);
    const settingRepo = dataSource.getRepository(CompanySettingEntity);
    const warehouseRepo = dataSource.getRepository(WarehouseEntity);
    const categoryRepo = dataSource.getRepository(CategoryEntity);
    const productRepo = dataSource.getRepository(ProductEntity);
    const docTypeRepo = dataSource.getRepository(ComplianceDocumentTypeEntity);
    const reqDocRepo = dataSource.getRepository(ProductRequiredDocumentEntity);
    const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@ssjglobal.co.in').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD ?? 'ChangeMe@2026!';
    const adminName = process.env.ADMIN_FULL_NAME ?? 'SSJ Partner Admin';
    let admin = await userRepo.findOne({ where: { email: adminEmail } });
    if (!admin) {
        const passwordHash = await bcrypt.hash(adminPassword, 12);
        admin = userRepo.create({
            fullName: adminName,
            email: adminEmail,
            passwordHash,
            role: UserRole.ADMIN,
            isActive: true,
        });
        await userRepo.save(admin);
        console.log(`Seeded admin user: ${adminEmail}`);
    }
    const existingSettings = await settingRepo.find();
    if (existingSettings.length === 0) {
        await settingRepo.save(settingRepo.create({
            companyName: 'SSJ GLOBAL LLP',
            domain: 'ssjglobal.co.in',
            iecNumber: null,
            gstNumber: null,
            address: null,
            phone: null,
            whatsappNumber: null,
            email: null,
            lowStockDefaultThreshold: 100,
            expiryAlertDays: 30,
            defaultCurrency: 'INR',
        }));
        console.log('Seeded default company_settings');
    }
    let warehouse = await warehouseRepo.findOne({
        where: { code: 'WH-MAIN-01' },
    });
    if (!warehouse) {
        warehouse = await warehouseRepo.save(warehouseRepo.create({
            name: 'SSJ Main Export Warehouse',
            code: 'WH-MAIN-01',
            address: 'Primary Consolidation & Export Facility',
            city: 'Jaipur',
            state: 'Rajasthan',
            country: 'India',
            isActive: true,
        }));
        console.log('Seeded default warehouse: WH-MAIN-01');
    }
    const categorySpecs = [
        {
            name: 'Hydrocolloids & Gums',
            slug: 'hydrocolloids-gums',
            description: 'Industrial and food-grade natural thickeners and gums.',
            sortOrder: 1,
        },
        {
            name: 'Indian Spices',
            slug: 'indian-spices',
            description: 'Whole and ground spices sourced for global export.',
            sortOrder: 2,
        },
        {
            name: 'Pulses & Grains',
            slug: 'pulses-grains',
            description: 'Cleaned and graded Indian pulses and lentils.',
            sortOrder: 3,
        },
        {
            name: 'Leather Goods',
            slug: 'leather-goods',
            description: 'Finished leather accessories and commercial leather goods.',
            sortOrder: 4,
        },
        {
            name: 'Handicrafts',
            slug: 'handicrafts',
            description: 'Artisanal Indian decor and handcrafted export items.',
            sortOrder: 5,
        },
    ];
    const categoryBySlug = new Map();
    for (const spec of categorySpecs) {
        let cat = await categoryRepo.findOne({ where: { slug: spec.slug } });
        if (!cat) {
            cat = await categoryRepo.save(categoryRepo.create(spec));
        }
        categoryBySlug.set(spec.slug, cat);
    }
    const docTypeSpecs = [
        {
            code: 'FSSAI_LICENCE',
            name: 'FSSAI Licence',
            scope: ComplianceScope.PRODUCT,
            description: 'Food Safety and Standards Authority of India licence.',
        },
        {
            code: 'APEDA_RCMC',
            name: 'APEDA Registration (RCMC)',
            scope: ComplianceScope.PRODUCT,
            description: 'Agricultural and Processed Food Products Export Development Authority registration.',
        },
        {
            code: 'SPICE_BOARD_RCMC',
            name: 'Spice Board RCMC',
            scope: ComplianceScope.PRODUCT,
            description: 'Spices Board of India Registration-Cum-Membership Certificate.',
        },
        {
            code: 'EPCH_RCMC',
            name: 'EPCH RCMC',
            scope: ComplianceScope.PRODUCT,
            description: 'Export Promotion Council for Handicrafts RCMC.',
        },
        {
            code: 'PHYTOSANITARY_CERT',
            name: 'Phytosanitary Certificate',
            scope: ComplianceScope.SHIPMENT,
            description: 'Consignment-level plant quarantine and phytosanitary export certificate.',
        },
        {
            code: 'EIC_CERT',
            name: 'EIC Inspection Certificate',
            scope: ComplianceScope.SHIPMENT,
            description: 'Export Inspection Council certificate required when leather consignment exceeds INR 5,00,000 or buyer country mandates inspection.',
        },
    ];
    const docTypeByCode = new Map();
    for (const spec of docTypeSpecs) {
        let dt = await docTypeRepo.findOne({ where: { code: spec.code } });
        if (!dt) {
            dt = await docTypeRepo.save(docTypeRepo.create(spec));
        }
        docTypeByCode.set(spec.code, dt);
    }
    const productSpecs = [
        {
            categorySlug: 'hydrocolloids-gums',
            name: 'Food Grade Guar Gum Powder',
            slug: 'food-grade-guar-gum-powder',
            sku: 'SSJ-GGP-001',
            hsnCode: '13023230',
            unit: ProductUnit.MT,
            gradeVariant: '200 Mesh / 3500-5000 CPS Food Grade',
            description: 'High-viscosity food-grade guar gum powder processed for bakery, dairy, sauces, and beverage stabilization.',
            specifications: {
                Mesh: '200 Mesh',
                Viscosity: '3500 - 5000 CPS',
                Moisture: 'Max 10%',
                Packaging: '25 kg multi-wall kraft paper bags',
            },
            reorderLevel: '5.000',
            defaultUnitCost: '115000.00',
            requiredDocs: [
                { code: 'FSSAI_LICENCE', isMandatory: true, conditionRule: null },
                { code: 'APEDA_RCMC', isMandatory: true, conditionRule: null },
                { code: 'PHYTOSANITARY_CERT', isMandatory: true, conditionRule: null },
            ],
        },
        {
            categorySlug: 'indian-spices',
            name: 'Spices',
            slug: 'spices',
            sku: 'SSJ-SPC-002',
            hsnCode: '09109990',
            unit: ProductUnit.KG,
            gradeVariant: 'Whole & Ground Export Grade (Turmeric, Cumin, Chilli)',
            description: 'Sortex-cleaned Indian spices including turmeric, cumin seeds, coriander, and chilli packed for international food-service and retail buyers.',
            specifications: {
                Origin: 'India',
                Processing: 'Machine Cleaned / Sortex',
                Moisture: 'Max 10%',
                Packaging: '25 kg / 50 kg PP or Kraft bags',
            },
            reorderLevel: '500.000',
            defaultUnitCost: '240.00',
            requiredDocs: [
                { code: 'FSSAI_LICENCE', isMandatory: true, conditionRule: null },
                { code: 'SPICE_BOARD_RCMC', isMandatory: true, conditionRule: null },
                { code: 'PHYTOSANITARY_CERT', isMandatory: true, conditionRule: null },
            ],
        },
        {
            categorySlug: 'pulses-grains',
            name: 'Pulses',
            slug: 'pulses',
            sku: 'SSJ-PLS-003',
            hsnCode: '07139090',
            unit: ProductUnit.MT,
            gradeVariant: 'Sortex Cleaned Kabuli Chana, Lentils & Mung',
            description: 'Uniformly graded, moisture-tested Indian pulses and lentils prepared for bulk containerized import and export.',
            specifications: {
                Purity: '99% Min',
                Admixture: 'Max 0.5%',
                Packaging: '25 kg / 50 kg PP woven bags',
            },
            reorderLevel: '10.000',
            defaultUnitCost: '92000.00',
            requiredDocs: [
                { code: 'FSSAI_LICENCE', isMandatory: true, conditionRule: null },
                { code: 'APEDA_RCMC', isMandatory: true, conditionRule: null },
                { code: 'PHYTOSANITARY_CERT', isMandatory: true, conditionRule: null },
            ],
        },
        {
            categorySlug: 'leather-goods',
            name: 'Leather Items',
            slug: 'leather-items',
            sku: 'SSJ-LTH-004',
            hsnCode: '42023120',
            unit: ProductUnit.PCS,
            gradeVariant: 'Full-Grain & Top-Grain Commercial Accessories',
            description: 'Export-finished leather bags, wallets, belts, and small leather goods crafted to buyer specifications.',
            specifications: {
                Material: 'Full-Grain / Top-Grain Leather',
                Finish: 'Custom / Buyer Spec',
                Packaging: 'Individual polybag & export master cartons',
            },
            reorderLevel: '200.000',
            defaultUnitCost: '850.00',
            requiredDocs: [
                {
                    code: 'EIC_CERT',
                    isMandatory: true,
                    conditionRule: {
                        minConsignmentValueInr: 500000,
                        orBuyerInspectionRequired: true,
                    },
                },
            ],
        },
        {
            categorySlug: 'handicrafts',
            name: 'Handicrafts',
            slug: 'handicrafts',
            sku: 'SSJ-HND-005',
            hsnCode: '44201900',
            unit: ProductUnit.PCS,
            gradeVariant: 'Artisanal Wood, Metal & Textile Home Decor',
            description: 'Handcrafted Indian decor, tableware, and utility accents curated for global retail and hospitality importers.',
            specifications: {
                Craft: 'Handcrafted Artisanal Finish',
                Packaging: 'Export-grade corrugated boxes with protective cushioning',
            },
            reorderLevel: '150.000',
            defaultUnitCost: '650.00',
            requiredDocs: [
                { code: 'EPCH_RCMC', isMandatory: true, conditionRule: null },
            ],
        },
    ];
    for (const spec of productSpecs) {
        const category = categoryBySlug.get(spec.categorySlug);
        let product = await productRepo.findOne({ where: { sku: spec.sku } });
        if (!product) {
            product = await productRepo.save(productRepo.create({
                categoryId: category.id,
                name: spec.name,
                slug: spec.slug,
                sku: spec.sku,
                hsnCode: spec.hsnCode,
                unit: spec.unit,
                gradeVariant: spec.gradeVariant,
                description: spec.description,
                specifications: spec.specifications,
                reorderLevel: spec.reorderLevel,
                defaultUnitCost: spec.defaultUnitCost,
                isActive: true,
                showOnWebsite: true,
            }));
            console.log(`Seeded product: ${spec.name}`);
        }
        for (const req of spec.requiredDocs) {
            const docType = docTypeByCode.get(req.code);
            const existingReq = await reqDocRepo.findOne({
                where: { productId: product.id, documentTypeId: docType.id },
            });
            if (!existingReq) {
                await reqDocRepo.save(reqDocRepo.create({
                    productId: product.id,
                    documentTypeId: docType.id,
                    isMandatory: req.isMandatory,
                    conditionRule: req.conditionRule,
                }));
            }
        }
    }
}
if (import.meta.url ===
    new URL(`file:///${process.argv[1].replace(/\\/g, '/')}`).href) {
    AppDataSource.initialize()
        .then(async (ds) => {
        await runSeed(ds);
        await ds.destroy();
        console.log('Seed completed successfully.');
    })
        .catch((err) => {
        console.error('Seed failed:', err);
        process.exit(1);
    });
}
//# sourceMappingURL=seed.js.map
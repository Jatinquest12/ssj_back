var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { ProductUnit } from '../../../common/enums/domain.enums.js';
let ProductEntity = class ProductEntity extends SoftDeleteUuidEntity {
    categoryId;
    category;
    name;
    slug;
    sku;
    hsnCode;
    unit;
    gradeVariant;
    description;
    specifications;
    imageUrl;
    reorderLevel;
    defaultUnitCost;
    isActive;
    showOnWebsite;
    batches;
};
__decorate([
    Index('idx_products_category_id'),
    Column({ name: 'category_id', type: 'uuid' }),
    __metadata("design:type", String)
], ProductEntity.prototype, "categoryId", void 0);
__decorate([
    ManyToOne('CategoryEntity', 'products', { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'category_id' }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "category", void 0);
__decorate([
    Column({ name: 'name', type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], ProductEntity.prototype, "name", void 0);
__decorate([
    Index('idx_products_slug_unique', { unique: true }),
    Column({ name: 'slug', type: 'varchar', length: 220 }),
    __metadata("design:type", String)
], ProductEntity.prototype, "slug", void 0);
__decorate([
    Index('idx_products_sku_unique', { unique: true }),
    Column({ name: 'sku', type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], ProductEntity.prototype, "sku", void 0);
__decorate([
    Column({ name: 'hsn_code', type: 'varchar', length: 30 }),
    __metadata("design:type", String)
], ProductEntity.prototype, "hsnCode", void 0);
__decorate([
    Column({
        name: 'unit',
        type: 'enum',
        enum: ProductUnit,
        default: ProductUnit.KG,
    }),
    __metadata("design:type", String)
], ProductEntity.prototype, "unit", void 0);
__decorate([
    Column({ name: 'grade_variant', type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "gradeVariant", void 0);
__decorate([
    Column({ name: 'description', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "description", void 0);
__decorate([
    Column({ name: 'specifications', type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "specifications", void 0);
__decorate([
    Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "imageUrl", void 0);
__decorate([
    Column({
        name: 'reorder_level',
        type: 'numeric',
        precision: 14,
        scale: 3,
        default: 0,
    }),
    __metadata("design:type", String)
], ProductEntity.prototype, "reorderLevel", void 0);
__decorate([
    Column({
        name: 'default_unit_cost',
        type: 'numeric',
        precision: 14,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ProductEntity.prototype, "defaultUnitCost", void 0);
__decorate([
    Column({ name: 'is_active', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ProductEntity.prototype, "isActive", void 0);
__decorate([
    Index('idx_products_show_on_website'),
    Column({ name: 'show_on_website', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ProductEntity.prototype, "showOnWebsite", void 0);
__decorate([
    OneToMany('BatchEntity', 'product'),
    __metadata("design:type", Object)
], ProductEntity.prototype, "batches", void 0);
ProductEntity = __decorate([
    Entity({ name: 'products' })
], ProductEntity);
export { ProductEntity };
//# sourceMappingURL=product.entity.js.map
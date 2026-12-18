var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
let CategoryEntity = class CategoryEntity extends SoftDeleteUuidEntity {
    name;
    slug;
    description;
    sortOrder;
    products;
};
__decorate([
    Column({ name: 'name', type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], CategoryEntity.prototype, "name", void 0);
__decorate([
    Index('idx_categories_slug_unique', { unique: true }),
    Column({ name: 'slug', type: 'varchar', length: 140 }),
    __metadata("design:type", String)
], CategoryEntity.prototype, "slug", void 0);
__decorate([
    Column({ name: 'description', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], CategoryEntity.prototype, "description", void 0);
__decorate([
    Column({ name: 'sort_order', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CategoryEntity.prototype, "sortOrder", void 0);
__decorate([
    OneToMany('ProductEntity', 'category'),
    __metadata("design:type", Object)
], CategoryEntity.prototype, "products", void 0);
CategoryEntity = __decorate([
    Entity({ name: 'categories' })
], CategoryEntity);
export { CategoryEntity };
//# sourceMappingURL=category.entity.js.map
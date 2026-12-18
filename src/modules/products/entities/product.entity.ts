import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { ProductUnit } from '../../../common/enums/domain.enums.js';
import type { CategoryEntity } from '../../categories/entities/category.entity.js';
import type { BatchEntity } from '../../batches/entities/batch.entity.js';

@Entity({ name: 'products' })
export class ProductEntity extends SoftDeleteUuidEntity {
  @Index('idx_products_category_id')
  @Column({ name: 'category_id', type: 'uuid' })
  categoryId: string;

  @ManyToOne('CategoryEntity', 'products', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: Relation<CategoryEntity>;

  @Column({ name: 'name', type: 'varchar', length: 200 })
  name: string;

  @Index('idx_products_slug_unique', { unique: true })
  @Column({ name: 'slug', type: 'varchar', length: 220 })
  slug: string;

  @Index('idx_products_sku_unique', { unique: true })
  @Column({ name: 'sku', type: 'varchar', length: 80 })
  sku: string;

  @Column({ name: 'hsn_code', type: 'varchar', length: 30 })
  hsnCode: string;

  @Column({
    name: 'unit',
    type: 'enum',
    enum: ProductUnit,
    default: ProductUnit.KG,
  })
  unit: ProductUnit;

  @Column({ name: 'grade_variant', type: 'varchar', length: 160, nullable: true })
  gradeVariant: string | null;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string | null;

  @Column({ name: 'specifications', type: 'jsonb', nullable: true })
  specifications: Record<string, string> | null;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl: string | null;

  @Column({
    name: 'reorder_level',
    type: 'numeric',
    precision: 14,
    scale: 3,
    default: 0,
  })
  reorderLevel: string;

  @Column({
    name: 'default_unit_cost',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  defaultUnitCost: string | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @Index('idx_products_show_on_website')
  @Column({ name: 'show_on_website', type: 'boolean', default: true })
  showOnWebsite: boolean;

  @OneToMany('BatchEntity', 'product')
  batches: Relation<BatchEntity[]>;
}

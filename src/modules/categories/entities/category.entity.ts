import { Column, Entity, Index, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { ProductEntity } from '../../products/entities/product.entity.js';

@Entity({ name: 'categories' })
export class CategoryEntity extends SoftDeleteUuidEntity {
  @Column({ name: 'name', type: 'varchar', length: 120 })
  name: string;

  @Index('idx_categories_slug_unique', { unique: true })
  @Column({ name: 'slug', type: 'varchar', length: 140 })
  slug: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string | null;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;

  @OneToMany('ProductEntity', 'category')
  products: Relation<ProductEntity[]>;
}

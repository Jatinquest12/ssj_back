import { Column, Entity, Index } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';

@Entity({ name: 'warehouses' })
export class WarehouseEntity extends SoftDeleteUuidEntity {
  @Column({ name: 'name', type: 'varchar', length: 150 })
  name: string;

  @Index('idx_warehouses_code_unique', { unique: true })
  @Column({ name: 'code', type: 'varchar', length: 50 })
  code: string;

  @Column({ name: 'address', type: 'text', nullable: true })
  address: string | null;

  @Column({ name: 'city', type: 'varchar', length: 100, nullable: true })
  city: string | null;

  @Column({ name: 'state', type: 'varchar', length: 100, nullable: true })
  state: string | null;

  @Column({ name: 'country', type: 'varchar', length: 100, default: 'India' })
  country: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
}

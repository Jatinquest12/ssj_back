import { Column, Entity } from 'typeorm';
import { BaseUuidEntity } from '../../../common/entities/base.entity.js';

@Entity({ name: 'company_settings' })
export class CompanySettingEntity extends BaseUuidEntity {
  @Column({ name: 'company_name', type: 'varchar', length: 200, default: 'SSJ GLOBAL LLP' })
  companyName: string;

  @Column({ name: 'domain', type: 'varchar', length: 150, default: 'ssjglobal.co.in' })
  domain: string;

  @Column({ name: 'iec_number', type: 'varchar', length: 64, nullable: true })
  iecNumber: string | null;

  @Column({ name: 'gst_number', type: 'varchar', length: 64, nullable: true })
  gstNumber: string | null;

  @Column({ name: 'address', type: 'text', nullable: true })
  address: string | null;

  @Column({ name: 'phone', type: 'varchar', length: 40, nullable: true })
  phone: string | null;

  @Column({ name: 'whatsapp_number', type: 'varchar', length: 40, nullable: true })
  whatsappNumber: string | null;

  @Column({ name: 'email', type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ name: 'low_stock_default_threshold', type: 'int', default: 100 })
  lowStockDefaultThreshold: number;

  @Column({ name: 'expiry_alert_days', type: 'int', default: 30 })
  expiryAlertDays: number;

  @Column({ name: 'default_currency', type: 'varchar', length: 10, default: 'INR' })
  defaultCurrency: string;
}

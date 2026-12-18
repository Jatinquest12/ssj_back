import { AuditLogEntity } from '../modules/audit/entities/audit-log.entity.js';
import { BatchEntity } from '../modules/batches/entities/batch.entity.js';
import { BuyerEntity } from '../modules/buyers/entities/buyer.entity.js';
import { CategoryEntity } from '../modules/categories/entities/category.entity.js';
import { ComplianceDocumentEntity } from '../modules/documents/entities/compliance-document.entity.js';
import { ComplianceDocumentTypeEntity } from '../modules/documents/entities/compliance-document-type.entity.js';
import { ProductRequiredDocumentEntity } from '../modules/documents/entities/product-required-document.entity.js';
import { EnquiryEntity } from '../modules/enquiries/entities/enquiry.entity.js';
import { OrderItemEntity } from '../modules/orders/entities/order-item.entity.js';
import { OrderEntity } from '../modules/orders/entities/order.entity.js';
import { ProductEntity } from '../modules/products/entities/product.entity.js';
import { CompanySettingEntity } from '../modules/settings/entities/company-setting.entity.js';
import { ShipmentEntity } from '../modules/shipments/entities/shipment.entity.js';
import { StockMovementEntity } from '../modules/stock/entities/stock-movement.entity.js';
import { SupplierEntity } from '../modules/suppliers/entities/supplier.entity.js';
import { UserEntity } from '../modules/users/entities/user.entity.js';
import { WarehouseEntity } from '../modules/warehouses/entities/warehouse.entity.js';
export const ALL_ENTITIES = [
    UserEntity,
    CompanySettingEntity,
    CategoryEntity,
    ProductEntity,
    WarehouseEntity,
    BatchEntity,
    StockMovementEntity,
    SupplierEntity,
    BuyerEntity,
    OrderEntity,
    OrderItemEntity,
    ShipmentEntity,
    ComplianceDocumentTypeEntity,
    ProductRequiredDocumentEntity,
    ComplianceDocumentEntity,
    EnquiryEntity,
    AuditLogEntity,
];
//# sourceMappingURL=entities.js.map
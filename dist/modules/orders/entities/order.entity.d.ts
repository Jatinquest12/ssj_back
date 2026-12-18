import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import { OrderStatus, OrderType } from '../../../common/enums/domain.enums.js';
import type { SupplierEntity } from '../../suppliers/entities/supplier.entity.js';
import type { BuyerEntity } from '../../buyers/entities/buyer.entity.js';
import type { WarehouseEntity } from '../../warehouses/entities/warehouse.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';
import type { OrderItemEntity } from './order-item.entity.js';
import type { ShipmentEntity } from '../../shipments/entities/shipment.entity.js';
export declare class OrderEntity extends SoftDeleteUuidEntity {
    orderNumber: string;
    orderType: OrderType;
    status: OrderStatus;
    supplierId: string | null;
    supplier: Relation<SupplierEntity | null>;
    buyerId: string | null;
    buyer: Relation<BuyerEntity | null>;
    enquiryId: string | null;
    warehouseId: string;
    warehouse: Relation<WarehouseEntity>;
    currency: string;
    totalValue: string;
    notes: string | null;
    createdById: string;
    createdBy: Relation<UserEntity>;
    items: Relation<OrderItemEntity[]>;
    shipment: Relation<ShipmentEntity | null>;
}

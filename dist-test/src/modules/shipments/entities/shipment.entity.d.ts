import type { Relation } from 'typeorm';
import { SoftDeleteUuidEntity } from '../../../common/entities/base.entity.js';
import type { OrderEntity } from '../../orders/entities/order.entity.js';
import type { UserEntity } from '../../users/entities/user.entity.js';
export declare class ShipmentEntity extends SoftDeleteUuidEntity {
    orderId: string;
    order: Relation<OrderEntity>;
    portOfLoading: string | null;
    portOfDischarge: string | null;
    destinationCountry: string | null;
    containerNumber: string | null;
    blNumber: string | null;
    eta: string | null;
    shippedAt: Date | null;
    deliveredAt: Date | null;
    requiresEicInspection: boolean;
    stockDeducted: boolean;
    stockReceived: boolean;
    overrideReason: string | null;
    overrideById: string | null;
    overrideBy: Relation<UserEntity | null>;
}

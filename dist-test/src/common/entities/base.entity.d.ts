export declare abstract class BaseUuidEntity {
    id: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare abstract class SoftDeleteUuidEntity extends BaseUuidEntity {
    deletedAt: Date | null;
}

export declare class CreateWarehouseDto {
    name: string;
    code: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    isActive?: boolean;
}
export declare class UpdateWarehouseDto {
    name?: string;
    code?: string;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string;
    isActive?: boolean;
}

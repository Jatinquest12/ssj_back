export declare class CreatePartnerDto {
    companyName: string;
    contactPerson?: string;
    email?: string;
    phone?: string;
    country: string;
    address?: string;
    taxId?: string;
    notes?: string;
    isActive?: boolean;
}
export declare class UpdatePartnerDto {
    companyName?: string;
    contactPerson?: string | null;
    email?: string | null;
    phone?: string | null;
    country?: string;
    address?: string | null;
    taxId?: string | null;
    notes?: string | null;
    isActive?: boolean;
}

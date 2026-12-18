export declare enum UserRole {
    ADMIN = "ADMIN",
    STAFF = "STAFF"
}
export declare enum ProductUnit {
    KG = "KG",
    MT = "MT",
    PCS = "PCS",
    BAGS = "BAGS"
}
export declare enum MovementType {
    INWARD = "INWARD",
    OUTWARD = "OUTWARD",
    ADJUSTMENT = "ADJUSTMENT",
    TRANSFER_IN = "TRANSFER_IN",
    TRANSFER_OUT = "TRANSFER_OUT",
    RETURN = "RETURN"
}
export declare enum MovementReferenceType {
    ORDER = "ORDER",
    SHIPMENT = "SHIPMENT",
    MANUAL = "MANUAL",
    TRANSFER = "TRANSFER"
}
export declare enum OrderType {
    IMPORT = "IMPORT",
    EXPORT = "EXPORT"
}
export declare enum OrderStatus {
    ENQUIRY = "ENQUIRY",
    QUOTED = "QUOTED",
    CONFIRMED = "CONFIRMED",
    PACKED = "PACKED",
    SHIPPED = "SHIPPED",
    DELIVERED = "DELIVERED",
    CANCELLED = "CANCELLED"
}
export declare enum EnquiryStatus {
    NEW = "NEW",
    CONTACTED = "CONTACTED",
    CONVERTED = "CONVERTED",
    CLOSED = "CLOSED"
}
export declare enum ComplianceScope {
    PRODUCT = "PRODUCT",
    SHIPMENT = "SHIPMENT"
}

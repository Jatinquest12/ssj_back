export var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "ADMIN";
    UserRole["STAFF"] = "STAFF";
})(UserRole || (UserRole = {}));
export var ProductUnit;
(function (ProductUnit) {
    ProductUnit["KG"] = "KG";
    ProductUnit["MT"] = "MT";
    ProductUnit["PCS"] = "PCS";
    ProductUnit["BAGS"] = "BAGS";
})(ProductUnit || (ProductUnit = {}));
export var MovementType;
(function (MovementType) {
    MovementType["INWARD"] = "INWARD";
    MovementType["OUTWARD"] = "OUTWARD";
    MovementType["ADJUSTMENT"] = "ADJUSTMENT";
    MovementType["TRANSFER_IN"] = "TRANSFER_IN";
    MovementType["TRANSFER_OUT"] = "TRANSFER_OUT";
    MovementType["RETURN"] = "RETURN";
})(MovementType || (MovementType = {}));
export var MovementReferenceType;
(function (MovementReferenceType) {
    MovementReferenceType["ORDER"] = "ORDER";
    MovementReferenceType["SHIPMENT"] = "SHIPMENT";
    MovementReferenceType["MANUAL"] = "MANUAL";
    MovementReferenceType["TRANSFER"] = "TRANSFER";
})(MovementReferenceType || (MovementReferenceType = {}));
export var OrderType;
(function (OrderType) {
    OrderType["IMPORT"] = "IMPORT";
    OrderType["EXPORT"] = "EXPORT";
})(OrderType || (OrderType = {}));
export var OrderStatus;
(function (OrderStatus) {
    OrderStatus["ENQUIRY"] = "ENQUIRY";
    OrderStatus["QUOTED"] = "QUOTED";
    OrderStatus["CONFIRMED"] = "CONFIRMED";
    OrderStatus["PACKED"] = "PACKED";
    OrderStatus["SHIPPED"] = "SHIPPED";
    OrderStatus["DELIVERED"] = "DELIVERED";
    OrderStatus["CANCELLED"] = "CANCELLED";
})(OrderStatus || (OrderStatus = {}));
export var EnquiryStatus;
(function (EnquiryStatus) {
    EnquiryStatus["NEW"] = "NEW";
    EnquiryStatus["CONTACTED"] = "CONTACTED";
    EnquiryStatus["CONVERTED"] = "CONVERTED";
    EnquiryStatus["CLOSED"] = "CLOSED";
})(EnquiryStatus || (EnquiryStatus = {}));
export var ComplianceScope;
(function (ComplianceScope) {
    ComplianceScope["PRODUCT"] = "PRODUCT";
    ComplianceScope["SHIPMENT"] = "SHIPMENT";
})(ComplianceScope || (ComplianceScope = {}));
//# sourceMappingURL=domain.enums.js.map
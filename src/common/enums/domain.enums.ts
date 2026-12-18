export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
}

export enum ProductUnit {
  KG = 'KG',
  MT = 'MT',
  PCS = 'PCS',
  BAGS = 'BAGS',
}

export enum MovementType {
  INWARD = 'INWARD',
  OUTWARD = 'OUTWARD',
  ADJUSTMENT = 'ADJUSTMENT',
  TRANSFER_IN = 'TRANSFER_IN',
  TRANSFER_OUT = 'TRANSFER_OUT',
  RETURN = 'RETURN',
}

export enum MovementReferenceType {
  ORDER = 'ORDER',
  SHIPMENT = 'SHIPMENT',
  MANUAL = 'MANUAL',
  TRANSFER = 'TRANSFER',
}

export enum OrderType {
  IMPORT = 'IMPORT',
  EXPORT = 'EXPORT',
}

export enum OrderStatus {
  ENQUIRY = 'ENQUIRY',
  QUOTED = 'QUOTED',
  CONFIRMED = 'CONFIRMED',
  PACKED = 'PACKED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum EnquiryStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  CONVERTED = 'CONVERTED',
  CLOSED = 'CLOSED',
}

export enum ComplianceScope {
  PRODUCT = 'PRODUCT',
  SHIPMENT = 'SHIPMENT',
}

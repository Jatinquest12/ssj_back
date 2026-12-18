import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js';
import { ProductUnit } from '../../../common/enums/domain.enums.js';
export declare class ProductQueryDto extends PaginationQueryDto {
    categoryId?: string;
    isActive?: boolean;
    showOnWebsite?: boolean;
}
export declare class CreateProductDto {
    categoryId: string;
    name: string;
    slug?: string;
    sku: string;
    hsnCode: string;
    unit: ProductUnit;
    gradeVariant?: string;
    description?: string;
    specifications?: Record<string, string>;
    imageUrl?: string;
    reorderLevel?: number;
    defaultUnitCost?: number;
    isActive?: boolean;
    showOnWebsite?: boolean;
    requiredDocumentTypeIds?: string[];
}
export declare class UpdateProductDto {
    categoryId?: string;
    name?: string;
    slug?: string;
    sku?: string;
    hsnCode?: string;
    unit?: ProductUnit;
    gradeVariant?: string | null;
    description?: string | null;
    specifications?: Record<string, string> | null;
    imageUrl?: string | null;
    reorderLevel?: number;
    defaultUnitCost?: number | null;
    isActive?: boolean;
    showOnWebsite?: boolean;
}
export declare class RequiredDocRuleDto {
    documentTypeId: string;
    isMandatory?: boolean;
    conditionRule?: {
        minConsignmentValueInr?: number;
        orBuyerInspectionRequired?: boolean;
    } | null;
}
export declare class SetRequiredDocumentsDto {
    rules: RequiredDocRuleDto[];
}

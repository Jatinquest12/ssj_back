import { BaseUuidEntity } from '../../../common/entities/base.entity.js';
import { ComplianceScope } from '../../../common/enums/domain.enums.js';
export declare class ComplianceDocumentTypeEntity extends BaseUuidEntity {
    code: string;
    name: string;
    scope: ComplianceScope;
    description: string | null;
}

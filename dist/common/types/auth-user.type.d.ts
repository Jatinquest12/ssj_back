import { UserRole } from '../enums/domain.enums.js';
export interface AuthUser {
    id: string;
    email: string;
    fullName: string;
    role: UserRole;
}

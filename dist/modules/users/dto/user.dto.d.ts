import { UserRole } from '../../../common/enums/domain.enums.js';
export declare class CreateUserDto {
    fullName: string;
    email: string;
    password: string;
    role: UserRole;
    isActive?: boolean;
}
export declare class UpdateUserDto {
    fullName?: string;
    role?: UserRole;
    isActive?: boolean;
    password?: string;
}

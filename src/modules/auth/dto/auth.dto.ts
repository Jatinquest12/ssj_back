import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'ssjglobal.llp@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'ChangeMe@2026!' })
  @IsString()
  @MinLength(6)
  password: string;
}

export class RefreshTokenDto {
  @ApiProperty()
  @IsString()
  @MinLength(10)
  refreshToken: string;
}

export class ChangePasswordDto {
  @ApiProperty()
  @IsString()
  @MinLength(6)
  currentPassword: string;

  @ApiProperty({ example: 'NewSecurePass@2026!' })
  @IsString()
  @MinLength(8)
  newPassword: string;
}

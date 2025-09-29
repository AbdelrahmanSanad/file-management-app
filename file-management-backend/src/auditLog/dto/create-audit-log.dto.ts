import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateAuditLogDto {
  @IsOptional()
  @IsInt()
  userId?: number;

  @IsString()
  action: string;

  @IsString()
  method: string;

  @IsString()
  route: string;
}

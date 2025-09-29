import { IsOptional, IsInt, Min } from 'class-validator';

export class FilterAuditLogDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @IsInt()
  @Min(1)
  limit?: number = 20;

  @IsOptional()
  @IsInt()
  userId?: number;
}

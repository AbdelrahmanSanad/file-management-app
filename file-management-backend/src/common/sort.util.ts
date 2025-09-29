/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Prisma } from '@prisma/client';

const ALLOWED_SORT_FIELDS: Array<keyof Prisma.FileOrderByWithRelationInput> = [
  'createdAt',
  'updatedAt',
  'filename',
  'size',
  'fileType',
  'status',
] as any;

export function buildOrderBy(
  sortField?: string,
  sortOrder?: 'asc' | 'desc',
): Prisma.FileOrderByWithRelationInput | undefined {
  if (!sortField) return undefined;
  if (!ALLOWED_SORT_FIELDS.includes(sortField as any)) return undefined;
  return {
    [sortField]: (sortOrder as Prisma.SortOrder) || 'desc',
  } as Prisma.FileOrderByWithRelationInput;
}

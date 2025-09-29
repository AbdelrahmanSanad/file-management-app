import { File } from '@prisma/client';

export type SafeFile = Omit<
  File,
  'filepath' | 'errorMessage' | 'extractedResult'
> & {
  // include only metadata you want to expose
  createdAt: Date;
  updatedAt: Date;
};

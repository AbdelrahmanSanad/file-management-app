import { diskStorage } from 'multer';
import { extname } from 'path';

export const storage = diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

export const fileFilter = (allowedTypes: string[]) => {
  return (
    req: any,
    file: { mimetype: string },
    cb: (arg0: Error | null, arg1: boolean) => void,
  ) => {
    if (allowedTypes.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Unsupported file type'), false);
  };
};

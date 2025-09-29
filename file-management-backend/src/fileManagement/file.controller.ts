import {
  Controller,
  Get,
  Param,
  Query,
  Req,
  ParseIntPipe,
  UseInterceptors,
  UploadedFiles,
  Post,
} from '@nestjs/common';
import { FileService } from './file.service';
import { FileQueryDto } from './dto/file-query.dto';
import { AuthenticatedRequest } from 'src/types/authnticatedRequest';
import { FilesInterceptor } from '@nestjs/platform-express';
import { fileFilter, storage } from './multer.config';

@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}
  @Post('upload')
  @UseInterceptors(
    FilesInterceptor('files', 5, {
      storage,
      fileFilter: fileFilter([
        'application/pdf',
        'image/png',
        'image/jpeg',
        'text/csv',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
      ]),
      limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
    }),
  )
  async upload(
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user.id;
    const created: Array<
      Awaited<ReturnType<typeof this.fileService.createFileRecord>>
    > = [];
    for (const f of files) {
      const rec = await this.fileService.createFileRecord({
        filename: f.originalname,
        filepath: f.path,
        fileType: f.mimetype,
        size: f.size,
        userId,
      });
      created.push(rec);
    }
    return { uploaded: created.length, files: created };
  }
  @Get()
  async list(@Req() req: AuthenticatedRequest, @Query() query: FileQueryDto) {
    const userId = Number(req.user?.id);
    return this.fileService.findFilesForUser(userId, query);
  }

  @Get('insights')
  async insights(@Req() req: AuthenticatedRequest) {
    const userId = Number(req.user?.id);
    return this.fileService.getUserFileInsights(userId);
  }

  @Get(':id')
  async details(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
  ) {
    const userId = Number(req.user?.id);
    return this.fileService.getFileDetails(userId, id);
  }
}

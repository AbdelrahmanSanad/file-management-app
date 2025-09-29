import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { FileProcessor } from './file.processor';
import { FileService } from '../fileManagement/file.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationsService } from 'src/notifications/notifications.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'file-processing',
      redis: { host: 'localhost', port: 6379 },
    }),
  ],
  providers: [FileProcessor, FileService, PrismaService, NotificationsService],
  exports: [],
})
export class QueueModule {}

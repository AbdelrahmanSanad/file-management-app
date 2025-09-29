/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { FileQueryDto } from './dto/file-query.dto';
import { buildOrderBy } from 'src/common/sort.util';
import { Prisma, File } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';
@Injectable()
export class FileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
    @InjectQueue('file-processing') private fileQueue: Queue,
  ) {}

  async createFileRecord(payload: {
    filename: string;
    filepath: string;
    fileType: string;
    size: number;
    userId: number;
  }) {
    const record = await this.prisma.file.create({ data: payload });
    // push to queue
    await this.fileQueue.add(
      { fileId: record.id },
      { attempts: 3, backoff: 5000 },
    );
    return record;
  }
  async findAll(
    userId: number,
    page: number,
    pageSize = 10,
    filters?: any,
    sort?: any,
  ) {
    const where: any = { userId };
    if (filters?.status) where.status = filters.status;
    if (filters?.fileType) where.fileType = filters.fileType;
    const total = await this.prisma.file.count({ where });
    const files = await this.prisma.file.findMany({
      where,
      orderBy: sort ? { [sort.field]: sort.order } : { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { total, page, pageSize, data: files };
  }

  async findOne(id: number) {
    const file = await this.prisma.file.findUnique({
      where: { id },
      include: { logs: true },
    });
    if (!file) throw new NotFoundException('File not found');
    return file;
  }
  async updateFileStatus(
    fileId: number,
    status: 'done' | 'failed',
    errorMessage?: string,
  ) {
    const file = await this.prisma.file.update({
      where: { id: fileId },
      data: {
        status,
        errorMessage: errorMessage ?? null,
      },
      include: { user: true },
    });

    this.notificationsService.sendNotification({
      userId: file.userId,
      message:
        status === 'done'
          ? `Your file "${file.filename}" has been processed successfully.`
          : `Processing of your file "${file.filename}" failed. ${errorMessage ?? ''}`,
      timestamp: new Date(),
    });

    return file;
  }
  async findFilesForUser(userId: number, q: FileQueryDto) {
    const page = q.page ?? 1;
    const pageSize = Math.min(q.pageSize ?? 10, 100); // cap pageSize
    const skip = (page - 1) * pageSize;

    const where: Prisma.FileWhereInput = { userId };
    if (q.status) where.status = q.status;
    if (q.fileType) where.fileType = q.fileType;

    const orderBy = buildOrderBy(q.sortField, q.sortOrder) ?? {
      createdAt: 'desc',
    };

    const [total, data] = await Promise.all([
      this.prisma.file.count({ where }),
      this.prisma.file.findMany({
        where,
        orderBy,
        skip,
        take: pageSize,
        select: {
          id: true,
          filename: true,
          fileType: true,
          size: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
    ]);

    return {
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
      data,
    } as const;
  }

  // Details for a single file (including extracted result + logs)
  async getFileDetails(userId: number, fileId: number) {
    const file = await this.prisma.file.findUnique({
      where: { id: fileId },
      include: {
        logs: { orderBy: { createdAt: 'asc' } },
      },
    });
    if (!file || file.userId !== userId)
      throw new NotFoundException('File not found');
    return file;
  }

  // Insights for a user
  async getUserFileInsights(userId: number) {
    // total files
    const totalFiles = await this.prisma.file.count({ where: { userId } });

    // breakdown by fileType
    const fileTypeGroups = await this.prisma.file.groupBy({
      by: ['fileType'],
      where: { userId },
      _count: { fileType: true },
    });

    // error / invalid count (status = 'failed' OR errorMessage not null)
    const failedCount = await this.prisma.file.count({
      where: {
        userId,
        OR: [{ status: 'failed' }, { errorMessage: { not: null } }],
      },
    });

    // optionally rate
    const errorRate =
      totalFiles > 0 ? +(failedCount / totalFiles).toFixed(4) : 0;

    return {
      totalFiles,
      fileTypeBreakdown: fileTypeGroups.map((g) => ({
        fileType: g.fileType,
        count: g._count.fileType,
      })),
      failedCount,
      errorRate,
    } as const;
  }
}

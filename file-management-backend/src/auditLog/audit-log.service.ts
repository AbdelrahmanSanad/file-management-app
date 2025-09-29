/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { AuditLog, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { FilterAuditLogDto } from './dto/filter-audit-log.dto';

@Injectable()
export class AuditLogService {
  constructor(private readonly prisma: PrismaService) {}

  // Type-safe create
  createLog(data: CreateAuditLogDto): Promise<AuditLog> {
    // Prisma expects a Prisma.AuditLogCreateInput type
    const prismaData: Prisma.AuditLogCreateInput = {
      action: data.action,
      method: data.method,
      route: data.route,
      user: data.userId ? { connect: { id: data.userId } } : undefined,
    };

    return this.prisma.auditLog.create({ data: prismaData });
  }

  // Paginated and filtered fetch
  async findAll(filter?: FilterAuditLogDto): Promise<AuditLog[]> {
    const page = filter?.page ?? 1;
    const limit = filter?.limit ?? 20;

    const where: Prisma.AuditLogWhereInput = {};
    if (filter?.userId) {
      where.userId = filter.userId;
    }

    return this.prisma.auditLog.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { timestamp: 'desc' },
    });
  }

  // Find one by ID
  async findById(id: number): Promise<AuditLog | null> {
    return this.prisma.auditLog.findUnique({ where: { id } });
  }
}

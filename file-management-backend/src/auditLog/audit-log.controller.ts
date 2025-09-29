/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { AuditLogService } from './audit-log.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { FilterAuditLogDto } from './dto/filter-audit-log.dto';
import { AuditLog } from '@prisma/client';

@Controller('audit-logs')
export class AuditLogController {
  constructor(private readonly auditLogService: AuditLogService) {}

  @Post()
  async create(@Body() createDto: CreateAuditLogDto): Promise<AuditLog> {
    return await this.auditLogService.createLog(createDto);
  }

  @Get()
  async findAll(@Query() filter: FilterAuditLogDto): Promise<AuditLog[]> {
    return await this.auditLogService.findAll(filter);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AuditLog | null> {
    return await this.auditLogService.findById(Number(id));
  }
}

import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuditLogService } from './audit-log.service';
import { AuthenticatedRequest } from 'src/types/authnticatedRequest';

@Injectable()
export class AuditLogMiddleware implements NestMiddleware {
  constructor(private readonly auditLogService: AuditLogService) {}

  async use(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;
    const userId = req.user?.id ?? null;
    await this.auditLogService.createLog({
      action: 'request',
      method,
      route: originalUrl,
      userId,
    });
    next();
  }
}

/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, from } from 'rxjs';
import { tap, switchMap } from 'rxjs/operators';
import { AuditLogService } from './audit-log.service';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(private readonly auditLogService: AuditLogService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const userId = req.user?.id ?? null;
    const method = req.method;
    const route = req.url;

    return next.handle().pipe(
      switchMap((data) =>
        from(
          this.auditLogService.createLog({
            userId,
            action: 'REQUEST',
            method,
            route,
          }),
        ).pipe(
          tap(() => {}),
          switchMap(() => [data]),
        ),
      ),
    );
  }
}

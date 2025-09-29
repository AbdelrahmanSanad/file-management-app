import { Controller, Sse, MessageEvent, Query } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { Notification, NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Sse()
  streamNotifications(
    @Query('userId') userId?: string,
  ): Observable<MessageEvent> {
    const parsedUserId = userId ? Number(userId) : undefined;
    return this.notificationsService.getNotifications(parsedUserId).pipe(
      map((notification: Notification) => ({
        data: notification,
      })),
    );
  }
}

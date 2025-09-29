import { Injectable } from '@nestjs/common';
import { Subject, Observable } from 'rxjs';

export interface Notification {
  userId: number;
  message: string;
  timestamp: Date;
}

@Injectable()
export class NotificationsService {
  private notificationStream = new Subject<Notification>();

  sendNotification(notification: Notification) {
    this.notificationStream.next(notification);
  }

  getNotifications(userId?: number): Observable<Notification> {
    if (userId) {
      return new Observable<Notification>((subscriber) => {
        const sub = this.notificationStream.subscribe((notification) => {
          if (notification.userId === userId) subscriber.next(notification);
        });
        return () => sub.unsubscribe();
      });
    }
    return this.notificationStream.asObservable();
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NotificationService } from './services/notification.service';
import { Notification } from './model/notification.model';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './notification.html',
  styleUrls: ['./notification.css']
})
export class NotificationComponent implements OnInit {
  private service = inject(NotificationService);

  notifications = signal<Notification[]>([]);
  userId = signal<number>(1); 

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications() {
    this.service.getNotifications(this.userId()).subscribe({
      next: (res) => this.notifications.set(res),
      error: (err) => console.error('Failed to load notifications:', err)
    });
  }

  markAsRead(id: number) {
    this.service.markAsRead(id).subscribe({
      next: () => {
        // ✅ Fix: Use notificationID and update the status string correctly
        this.notifications.update(list => 
          list.map(n => n.notificationID === id 
            ? { ...n, status: 'Read' } 
            : n
          )
        );
      },
      error: (err) => console.error('Error marking as read:', err)
    });
  }
}
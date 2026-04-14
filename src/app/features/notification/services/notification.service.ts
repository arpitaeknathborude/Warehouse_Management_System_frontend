import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notification } from '../model/notification.model';
 
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
 
  private apiUrl = 'https://localhost:7056/api/Notification'; // change if needed
 
  constructor(private http: HttpClient) {}
 
  // GET notifications by user
  getNotifications(userId: number): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/${userId}`);
  }
 
  // MARK AS READ
  markAsRead(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, {});
  }
}
 
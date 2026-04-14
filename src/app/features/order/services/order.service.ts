import { Injectable } from '@angular/core';
 
import { HttpClient } from '@angular/common/http';
 
import { Observable } from 'rxjs';
 
@Injectable({
 
  providedIn: 'root'
 
})
 
export class OrderService {
 
  private apiUrl = 'https://localhost:7056/api/order';
 
  constructor(private http: HttpClient) {}
 
  getAll(): Observable<any[]> {
 
    return this.http.get<any[]>(this.apiUrl);
 
  }
 
  getItems(): Observable<any[]> {
 
    return this.http.get<any[]>('https://localhost:7056/api/item');
 
  }
 
  create(order: any): Observable<any> {
 
    return this.http.post(this.apiUrl, order);
 
  }
 
  update(order: any): Observable<any> {
 
    return this.http.put(`${this.apiUrl}/${order.orderID}`, order);
 
  }
 
  delete(id: number): Observable<any> {
 
    return this.http.delete(`${this.apiUrl}/${id}`);
 
  }
 
}
 
 
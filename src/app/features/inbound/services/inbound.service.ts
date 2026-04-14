import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
 
@Injectable({
  providedIn: 'root'
})
export class InboundReceiptService {
 
  private apiUrl = 'https://localhost:7056/api/inboundreceipt';
 
  constructor(private http: HttpClient) {}
 
  getAll() {
    return this.http.get<any[]>(this.apiUrl);
  }
 
  create(data: any) {
    return this.http.post(this.apiUrl, data);
  }
 
  update(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
 
  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
 
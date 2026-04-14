import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Packing,PackingCreate, PackingUpdate  } from '../model/packing.model';


@Injectable({

  providedIn: 'root'

})

export class PackingService {
  private baseUrl = 'https://localhost:7056/api/packing';
  constructor(private http: HttpClient) {}

  // ✅ GET ALL

  getAll(): Observable<Packing[]> {
    return this.http.get<Packing[]>(this.baseUrl);

  }

  // ✅ CREATE

  create(data: PackingCreate): Observable<any> {
    return this.http.post(this.baseUrl, data);

  }

  // ✅ UPDATE STATUS

  update(id: number, data: PackingUpdate): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);

  }

  // ✅ DELETE

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);

  }

}
 
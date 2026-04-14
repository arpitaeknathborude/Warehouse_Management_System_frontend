import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { ShipmentCreate,Shipment,ShipmentUpdate } from '../model/shipment.model';


@Injectable({

  providedIn: 'root'

})

export class ShipmentService {

  private baseUrl = 'https://localhost:7056/api/shipment';

  constructor(private http: HttpClient) {}

  // CREATE

  create(data: ShipmentCreate): Observable<Shipment> {

    return this.http.post<Shipment>(this.baseUrl, data);

  }

  // GET ALL

  getAll(): Observable<Shipment[]> {

    return this.http.get<Shipment[]>(this.baseUrl);

  }

  // UPDATE STATUS

  updateStatus(id: number, data: ShipmentUpdate): Observable<Shipment> {

    return this.http.put<Shipment>(`${this.baseUrl}/status/${id}`, data);

  }

  // DELETE (if you add in backend)

  delete(id: number) {

    return this.http.delete(`${this.baseUrl}/${id}`);

  }

}
 
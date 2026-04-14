import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PickTask } from '../model/picktask.model';
import { PickTaskCreate } from '../model/picktask.model';


@Injectable({

  providedIn: 'root'

})

export class PickTaskService {

  private apiUrl = 'https://localhost:7056/api/picktask';

  constructor(private http: HttpClient) {}

  getAll(): Observable<PickTaskCreate[]> {

    return this.http.get<PickTaskCreate[]>(this.apiUrl);

  }

  create(data: PickTaskCreate): Observable<any> {

    return this.http.post(this.apiUrl, data);

  }

  update(id: number, data: any) {

    return this.http.put(`${this.apiUrl}/status/${id}`, data);

  }

  delete(id: number): Observable<any> {

    return this.http.delete(`${this.apiUrl}/${id}`);

  }

}
 
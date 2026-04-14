import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PutAwayTask } from '../model/putaway.model';

@Injectable({

  providedIn: 'root'

})

export class PutAwayTaskService {

  private api = 'https://localhost:7056/api/putawaytask';
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<PutAwayTask[]>(this.api);
  }
  create(data: any) {
    return this.http.post(this.api, data);
  }
  update(id: number, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }
  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
 
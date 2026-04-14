import { Injectable } from '@angular/core';
import { Item } from '../model/item.model';
import { HttpClient } from '@angular/common/http';


@Injectable({ providedIn: 'root' })

export class ItemService {

  private api = 'https://localhost:7056/api/Item';

  constructor(private http: HttpClient) {}

  getAll() {

    return this.http.get<Item[]>(this.api);

  }

  getById(id: number) {

    return this.http.get<Item>(`${this.api}/${id}`);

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
 
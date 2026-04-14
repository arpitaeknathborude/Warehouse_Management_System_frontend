import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';

import { Inventory } from '../model/inventory.model';

@Injectable({

  providedIn: 'root'

})

export class InventoryService {

  private api = 'https://localhost:7056/api/inventorybalance';

  constructor(private http: HttpClient) {}

  getAll() {

    return this.http.get<Inventory[]>(this.api);

  }

}
 
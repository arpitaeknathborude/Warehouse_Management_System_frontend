import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { CreateUserRequest } from '../../../core/models/user.model';

@Injectable({

  providedIn: 'root'

})

export class UserService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7056/api/Auth';

  createUser(data: CreateUserRequest) {

    return this.http.post(`${this.apiUrl}/Register`, data);

  }

  getUsers() {

    return this.http.get<any[]>(this.apiUrl);

  }

  updateUser(id: number, data: any) {
  return this.http.put(`${this.apiUrl}/update/${id}`, data);
}

deleteUser(id: number) {

  return this.http.delete(`${this.apiUrl}/${id}`);

}
 

}
 
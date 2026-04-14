 import { Injectable, inject, signal } from '@angular/core';

 import { HttpClient } from '@angular/common/http';

 import { LoginRequest, LoginResponse, UserRole } from '../models/auth.model';

@Injectable({

  providedIn: 'root'

})

export class AuthService  {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7056/api/auth';

  // ✅ SIGNAL

  roleSignal = signal<UserRole | null>(null);

 

  constructor() {

    // ✅ Load role on app start

    const role = localStorage.getItem('role') as UserRole;

    this.roleSignal.set(role);
    console.log(role);

  }

  login(data: LoginRequest) {

    
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data);


  }

  // ✅ IMPORTANT

  saveAuth(res: LoginResponse) {

    localStorage.setItem('token', res.token);

    localStorage.setItem('role', res.role);

    

    this.roleSignal.set(res.role); // 🔥 update UI instantly

  }

  logout() {

    localStorage.clear();

    this.roleSignal.set(null);

  }

  isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }

}
 
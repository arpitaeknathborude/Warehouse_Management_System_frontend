export interface LoginRequest {

  email: string;

  password: string;

}

export type UserRole =

  | 'Admin'

  | 'Supervisor'

  | 'Operator'

  | 'Inventory'

  | 'Logistics';

export interface LoginResponse {

  token: string;

  role: UserRole;

}
 
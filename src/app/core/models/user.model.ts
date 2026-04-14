export type UserRole =

  | 'Admin'

  | 'Supervisor'

  | 'Operator'

  | 'InventoryPlanner'

  | 'Logistics';

export interface CreateUserRequest {

  name: string;

  role: string;

  email: string;

  phone: string;

  password: string;

}
 
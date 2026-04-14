export interface Packing {

  packID: number;

  orderID: number;

  packageType: string;

  weight: number;

  status: string;

}

export interface PackingCreate {

  orderID: number;

  packageType: string;

  weight: number;

}

export interface PackingUpdate {

  status: string;

}
 
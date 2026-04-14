export interface Shipment {

  shipmentID: number;

  orderID: number;

  carrier: string;

  dispatchDate: string;

  deliveryDate: string | null;

  status: string;

}

export interface ShipmentCreate {

  orderID: number;

  carrier: string;

}

export interface ShipmentUpdate {

  status: string;

  deliveryDate?: string;

}
 
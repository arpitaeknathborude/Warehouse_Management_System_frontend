export interface PickTask {

  pickTaskID: number;

  orderID: number;

  orderNumber: string;

  itemID: number;

  itemName: string;

  binID: number;

  binCode: string;

  pickQuantity: number;

  status: string;

}
 
export interface PickTaskCreate {

  orderID: number;

  itemID: number;

  binID: number;

  pickQuantity: number;

}
 
export interface OrderItemCreate {
 
  ItemID: number;
 
  Quantity: number;
 
}
 
export interface OrderCreate {
 
  OrderNumber: string;
 
  CustomerName: string;
 
  DeliveryAddress: string;
 
  OrderDate: string;
 
  RequiredDate: string;
 
  Items: OrderItemCreate[];
 
}
 
 
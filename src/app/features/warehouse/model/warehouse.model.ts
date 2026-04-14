// model/warehouse.ts
export interface Warehouse {
  warehouseID: number;
  name: string;
  location: string;
  status: string;
  // Add the question mark to make them optional
  totalZones?: number; 
  totalItems?: number;
  totalWarehouses?: number;
}

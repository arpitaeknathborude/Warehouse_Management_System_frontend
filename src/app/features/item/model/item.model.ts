export interface Item {
  
  itemID?: number;

  name: string;

  sku: string;

  description: string;

  unitOfMeasure: string;

  status: 'Active' | 'Inactive';

}
 
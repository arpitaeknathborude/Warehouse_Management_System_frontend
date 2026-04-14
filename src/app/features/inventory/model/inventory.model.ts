export interface Inventory {

  balanceID: number;

  itemID: number;

  binID: number;

  quantityOnHand: number;

  reservedQuantity: number;

  item?: {

    itemName: string;

  };

  binLocation?: {

    binCode: string;

  };

}
 
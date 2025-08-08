export interface Product {
  id?: number;
  prodName: string;
  prodDesc: string;
  prodCat: string;
  make: string;
  availabilityQty: number;
  price: number;
  uom: string;
  prodRating: number;
  imageUrl: string;
  dateOfManufacture?: string;
}

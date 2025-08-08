import { Product } from "./Product";

export interface ProductApiResponse {
  data: Product[];
  message: string;
}
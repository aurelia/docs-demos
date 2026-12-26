import { resolve } from '@aurelia/kernel';
import { IProductService, ProductDetail } from './product-service';

export class Products {
  promise: Promise<ProductDetail[]> = resolve(IProductService).getAll();
}

import { customElement } from '@aurelia/runtime-html';
import { resolve } from '@aurelia/kernel';
import { IProductService, ProductDetail } from './product-service';
import template from './products.html?raw';

@customElement({ name: 'pro-ducts', template })
export class Products {
  promise: Promise<ProductDetail[]> = resolve(IProductService).getAll();
}

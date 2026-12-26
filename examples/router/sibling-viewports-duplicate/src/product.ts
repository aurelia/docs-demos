import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import { resolve } from '@aurelia/kernel';
import { IProductService, ProductDetail } from './product-service';
import template from './product.html?raw';

@customElement({ name: 'pro-duct', template })
export class Product implements IRouteViewModel {
  private readonly productService = resolve(IProductService);
  promise: Promise<ProductDetail>;

  canLoad(params: Params): boolean {
    this.promise = this.productService.get(Number(params.id));
    return true;
  }
}

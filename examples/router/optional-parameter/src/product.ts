import { IRouteViewModel, Params } from '@aurelia/router';
import { resolve } from '@aurelia/kernel';
import { IProductService, ProductDetail } from './product-service';

export class Product implements IRouteViewModel {
  private readonly productService = resolve(IProductService);
  promise: Promise<ProductDetail>;

  public canLoad(params: Params): boolean {
    let id = Number(params.id);
    if (Number.isNaN(id)) {
      id = Math.ceil(Math.random() * 3);
    }

    this.promise = this.productService.get(id);
    return true;
  }
}

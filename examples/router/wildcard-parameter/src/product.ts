import { IRouteViewModel, Params } from '@aurelia/router';
import { resolve } from '@aurelia/kernel';
import { IProductService, ProductDetail } from './product-service';

export class Product implements IRouteViewModel {
  private readonly productService = resolve(IProductService);
  promise: Promise<ProductDetail>;
  showImage: boolean;

  public canLoad(params: Params): boolean {
    const id = Number(params.id);
    this.promise = this.productService.get(id);
    this.showImage = params.rest == 'image';
    return true;
  }
}

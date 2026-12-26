import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import template from './product.html?raw';

@customElement({ name: 'pro-duct', template })
export class Product implements IRouteViewModel {
  id: string;

  public canLoad(params: Params): boolean {
    console.log(params.id);
    this.id = params.id;
    return true;
  }
}

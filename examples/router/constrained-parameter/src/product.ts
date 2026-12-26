import { IRouteViewModel, Params } from '@aurelia/router';

export class Product implements IRouteViewModel {
  id: string;

  canLoad(params: Params): boolean {
    this.id = params.id;
    return true;
  }
}

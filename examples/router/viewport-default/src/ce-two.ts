import { IRouteViewModel, Params } from '@aurelia/router';

export class CeTwo implements IRouteViewModel {
  id: string;

  canLoad(params: Params): boolean {
    this.id = params.id;
    return true;
  }
}

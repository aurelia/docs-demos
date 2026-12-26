import { IRouteViewModel, Params } from '@aurelia/router';

export class About implements IRouteViewModel {
  p1: string;
  p2: string;

  canLoad(params: Params): boolean {
    this.p1 = params.p1 ?? 'none';
    this.p2 = params.p2 ?? 'none';
    return true;
  }
}

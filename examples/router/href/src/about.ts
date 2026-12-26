import { IRouteViewModel, Params } from '@aurelia/router';

export class About implements IRouteViewModel {
  private id: string;

  loading(params: Params) {
    this.id = params.id ?? 'no id';
  }
}

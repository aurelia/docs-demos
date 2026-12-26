import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import { Hook1, Hook3 } from './hooks';

@customElement({
  name: 'c-one',
  template: `c1 \${id}`,
  dependencies: [Hook1, Hook3],
})
export class ChildOne implements IRouteViewModel {
  private id: string;

  public loading(params: Params) {
    this.id = params.id;
  }
}

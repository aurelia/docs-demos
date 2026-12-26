import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import { Hook2 } from './hooks';

@customElement({
  name: 'c-two',
  template: `c2 \${id}`,
  dependencies: [Hook2],
})
export class ChildTwo implements IRouteViewModel {
  private id: string;

  public loading(params: Params) {
    this.id = params.id;
  }
}

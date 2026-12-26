import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({
  name: 'c-two',
  template: `c2 \${id}`,
})
export class ChildTwo implements IRouteViewModel {
  private id: string;

  public loading(params: Params) {
    this.id = params.id;
  }
}

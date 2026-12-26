import { IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({
  name: 'c-two',
  template: `c2 <br>
  p1: \${p1} <br>
  p2: \${p2} <br>
  p3: \${p3} <br>
  query: \${query}`,
})
export class ChildTwo implements IRouteViewModel {
  private p1: string;
  private p2: string;
  private p3: string;
  private query: string;

  loading(params: Params, next: RouteNode) {
    this.p1 = params.p1;
    this.p2 = params.p2;
    this.p3 = params.p3;
    this.query = next.queryParams.toString();
  }
}

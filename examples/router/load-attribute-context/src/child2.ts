import { resolve } from '@aurelia/kernel';
import { IRouteContext, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-21', template: 'gc21' })
class GrandChildTwoOne {}

@customElement({ name: 'gc-22', template: 'gc22' })
class GrandChildTwoTwo {}

@route({
  routes: [
    { id: 'r1', path: ['', 'gc21'], component: GrandChildTwoOne },
    { id: 'r2', path: 'gc22', component: GrandChildTwoTwo },
  ],
})
@customElement({
  name: 'c-two',
  template: `c2 <br>
  <nav>
    <a load="route: r1">gc21</a>
    <a load="route: r2">gc22</a>
    <a load="route: r1; context.bind: parentCtx">Go to parent c1</a>
    <a load="route: r1; context.bind: null">Go to root c1</a>
    <a load="../c1">../c1</a>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildTwo {
  private readonly parentCtx: IRouteContext = resolve(IRouteContext).parent;
}

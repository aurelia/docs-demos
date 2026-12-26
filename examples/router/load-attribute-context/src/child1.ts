import { resolve } from '@aurelia/kernel';
import { IRouteContext, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-11', template: 'gc11' })
class GrandChildOneOne {}

@customElement({ name: 'gc-12', template: 'gc12' })
class GrandChildOneTwo {}

@route({
  routes: [
    { id: 'r1', path: ['', 'gc11'], component: GrandChildOneOne },
    { id: 'r2', path: 'gc12', component: GrandChildOneTwo },
  ],
})
@customElement({
  name: 'c-one',
  template: `c1 <br>
  <nav>
    <a load="route: r1">gc11</a>
    <a load="route: r2">gc12</a>
    <a load="route: r2; context.bind: parentCtx">Go to parent c2</a>
    <a load="route: r2; context.bind: null">Go to root c2</a>
    <a load="../c2">../c2</a>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildOne {
  private readonly parentCtx: IRouteContext = resolve(IRouteContext).parent;
}

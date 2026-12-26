import { route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-11', template: 'gc11' })
class GrandChildOneOne {}

@customElement({ name: 'gc-12', template: 'gc12' })
class GrandChildOneTwo {}

@route({
  routes: [
    { path: ['', 'gc11'], component: GrandChildOneOne },
    { path: 'gc12', component: GrandChildOneTwo },
  ],
})
@customElement({
  name: 'c-one',
  template: `c1 <br>
  <nav>
    <a load="gc11">gc11</a>
    <a load="gc12">gc12</a>
    <!-- path pointing to parent routing context -->
    <a load="../c2">../c2</a>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildOne {}

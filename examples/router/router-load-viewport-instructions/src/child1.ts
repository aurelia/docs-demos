import { resolve } from '@aurelia/kernel';
import { IContextRouter, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-11', template: 'gc11' })
export class GrandChildOneOne {}

@customElement({ name: 'gc-12', template: 'gc12' })
export class GrandChildOneTwo {}

@route({
  routes: [
    { id: 'gc11', path: ['', 'gc11'], component: GrandChildOneOne },
    { id: 'gc12', path: 'gc12', component: GrandChildOneTwo },
  ],
})
@customElement({
  name: 'c-one',
  template: `c1 <br>
  <nav>
    <button click.trigger="router.load({ component: 'gc11' })">Go to gc11</button>
    <button click.trigger="router.load({ component: 'gc12' })">Go to gc12</button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildOne {
  private readonly router = resolve(IContextRouter);
}

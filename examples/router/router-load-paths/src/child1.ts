import { resolve } from '@aurelia/kernel';
import { IContextRouter, route } from '@aurelia/router';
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
    <button click.trigger="router.load('gc11')">'gc11'</button>
    <button click.trigger="router.load('gc12')">'gc12'</button>
    <button click.trigger="router.load('../c2')">'../c2'</button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildOne {
  private readonly router = resolve(IContextRouter);
}

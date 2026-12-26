import { resolve } from '@aurelia/kernel';
import { IContextRouter, Params, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-21', template: 'gc21' })
class GrandChildTwoOne {}

@customElement({ name: 'gc-22', template: 'gc22' })
class GrandChildTwoTwo {}

@route({
  routes: [
    { path: ['', 'gc21'], component: GrandChildTwoOne },
    { path: 'gc22', component: GrandChildTwoTwo },
  ],
})
@customElement({
  name: 'c-two',
  template: `c2 <br>
  id: \${id}
  <nav>
    <button click.trigger="router.load('gc21')">'gc21'</button>
    <button click.trigger="router.load('gc22')">'gc22'</button>
    <button click.trigger="router.load('../c1')">'../c1'</button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildTwo {
  private id: string;
  private readonly router = resolve(IContextRouter);

  loading(params: Params) {
    this.id = params.id ?? 'NA';
  }
}

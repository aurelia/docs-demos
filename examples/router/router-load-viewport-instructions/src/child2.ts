import { resolve } from '@aurelia/kernel';
import { IContextRouter, Params, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-21', template: 'gc21' })
export class GrandChildTwoOne {}

@customElement({ name: 'gc-22', template: 'gc22' })
export class GrandChildTwoTwo {}

@route({
  routes: [
    { id: 'gc21', path: ['', 'gc21'], component: GrandChildTwoOne },
    { id: 'gc22', path: 'gc22', component: GrandChildTwoTwo },
  ],
})
@customElement({
  name: 'c-two',
  template: `c2 <br>
  id: \${id}
  <nav>
    <button click.trigger="router.load({ component: 'gc21' })">Go to gc21</button>
    <button click.trigger="router.load({ component: 'gc22' })">Go to gc22</button>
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

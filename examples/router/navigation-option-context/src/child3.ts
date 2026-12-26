import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-31', template: 'gc31' })
class GrandChildThreeOne {}

@customElement({ name: 'gc-32', template: 'gc32' })
class GrandChildThreeTwo {}

@route({
  routes: [
    { id: 'gc31', path: ['', 'gc31'], component: GrandChildThreeOne },
    { id: 'gc32', path: 'gc32', component: GrandChildThreeTwo },
  ],
})
@customElement({
  name: 'c-three',
  template: `c3 <br>
  <nav>
    <button click.trigger="load('gc31', true)">Go to gc31</button>
    <button click.trigger="load('gc32', true)">Go to gc32</button>
    <button click.trigger="load('c4')"        >Go to c4  </button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildThree {
  private readonly router: IRouter = resolve(IRouter);

  private load(route: string, useCurrentContext: boolean = false) {
    void this.router.load(
      route,
      useCurrentContext
        ? {
            // use the view model instance as navigation context
            context: this
          }
        : undefined
    );
  }
}

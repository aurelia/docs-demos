import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { customElement, INode } from '@aurelia/runtime-html';

@customElement({ name: 'gc-41', template: 'gc41' })
class GrandChildFourOne {}

@customElement({ name: 'gc-42', template: 'gc42' })
class GrandChildFourTwo {}

@route({
  routes: [
    { id: 'gc41', path: ['', 'gc41'], component: GrandChildFourOne },
    { id: 'gc42', path: 'gc42', component: GrandChildFourTwo },
  ],
})
@customElement({
  name: 'c-four',
  template: `c4 <br>
  <nav>
    <button click.trigger="load('gc41', true)">Go to gc41</button>
    <button click.trigger="load('gc42', true)">Go to gc42</button>
    <button click.trigger="load('c1')"        >Go to c1  </button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildFour {
  private readonly router: IRouter = resolve(IRouter);
  private readonly element = resolve(INode) as HTMLElement;

  private load(route: string, useCurrentContext: boolean = false) {
    void this.router.load(
      route,
      useCurrentContext
        ? {
            // use the HTML element as navigation context
            context: this.element
          }
        : undefined
    );
  }
}

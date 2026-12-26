import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { CustomElement } from '@aurelia/runtime-html';
import { ChildOne, GrandChildOneTwo } from './child1';
import { ChildTwo, GrandChildTwoTwo } from './child2';

@route({
  routes: [
    {
      id: 'c1',
      path: 'c1',
      component: ChildOne,
    },
    {
      id: 'c2',
      path: 'c2/:id?',
      component: ChildTwo,
    },
  ],
})
export class MyApp {
  private readonly router = resolve(IRouter);

  private loadRouteId() {
    // using a route id; the route is configured with the id 'c1'
    void this.router.load({ component: 'c1' });
  }

  private loadClass() {
    // using a class
    void this.router.load({ component: ChildTwo });
  }

  private loadSiblings() {
    // load sibling routes
    void this.router.load([
      // use custom element definition
      { component: CustomElement.getDefinition(ChildOne) },
      // use a function returning class
      { component: () => ChildTwo, params: { id: '42' } },
    ]);
  }

  private loadSiblingsWithChildren() {
    // load sibling routes with nested children and parameters etc.
    void this.router.load([
      // using a route id
      {
        component: 'c1',
        children: [{ component: GrandChildOneTwo }],
        viewport: 'vp2',
      },
      // using import
      {
        component: import('./child2'),
        params: { id: '21' },
        children: [{ component: GrandChildTwoTwo }],
        viewport: 'vp1',
      },
    ]);
  }
}

import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

@route({
  routes: [
    { path: 'c1', component: ChildOne },
    { path: 'c2', component: ChildTwo },
  ],
})
export class MyApp {
  private readonly router: IRouter = resolve(IRouter);

  open(path: string) {
    // By default, the router keeps the component and runs no hook if only the query or the fragment changes.
    void this.router.load(path, { transitionPlan: 'replace' });
  }
}

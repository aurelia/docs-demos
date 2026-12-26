import { resolve } from '@aurelia/kernel';
import { ICurrentRoute, route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

@route({
  title: 'Aurelia',
  routes: [
    { path: 'c1/:id', component: ChildOne, title: 'C1' },
    { path: 'c2/:id', component: ChildTwo, title: 'C2' },
  ],
})
export class MyApp {
  private readonly currentRoute = resolve(ICurrentRoute);
}

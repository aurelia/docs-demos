import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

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
}

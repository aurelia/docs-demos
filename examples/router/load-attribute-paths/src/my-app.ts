import { route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

@route({
  routes: [
    {
      id: 'c1',
      path: ['', 'c1'],
      component: ChildOne,
    },
    {
      id: 'c2',
      path: 'c2',
      component: ChildTwo,
    },
  ],
})
export class MyApp {}

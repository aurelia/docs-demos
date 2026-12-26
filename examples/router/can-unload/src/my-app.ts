import { route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

@route({
  routes: [
    { path: 'c1/:id', component: ChildOne },
    { path: 'c2/:id', component: ChildTwo },
  ],
})
export class MyApp {}

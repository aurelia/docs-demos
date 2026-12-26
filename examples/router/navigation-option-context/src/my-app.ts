import { route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';
import { ChildThree } from './child3';
import { ChildFour } from './child4';

@route({
  routes: [
    { path: 'c1', component: ChildOne },
    { path: 'c2/:id?', component: ChildTwo },
    { path: 'c3', component: ChildThree },
    { path: 'c4', component: ChildFour },
  ],
})
export class MyApp {}

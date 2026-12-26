import { route } from '@aurelia/router';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';
import { Workaround } from './workaround';

@route({
  routes: [
    { path: 'c1/:id?', component: ChildOne },
    { id: 'r2', path: 'c2/:id?', component: ChildTwo },
    { path: 'workaround', component: Workaround },
  ],
})
export class MyApp {}

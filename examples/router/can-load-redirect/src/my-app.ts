import { route } from '@aurelia/router';
import { ChildOne as WithPath } from './child1-path';
import { ChildOne as WithRouteId } from './child1-route-id';
import { ChildOne as WithSiblings } from './child1-siblings';
import { ChildTwo } from './child2';
import { Workaround } from './workaround';

@route({
  routes: [
    { path: 'c1-path/:id?', component: WithPath },
    { path: 'c1-route-id/:id?', component: WithRouteId },
    { path: 'c1-siblings/:id?', component: WithSiblings },
    { id: 'r2', path: 'c2/:id?', component: ChildTwo },
    { path: 'workaround', component: Workaround },
  ],
})
export class MyApp {}

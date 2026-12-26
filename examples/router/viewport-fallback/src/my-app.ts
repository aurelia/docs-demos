import { route } from '@aurelia/router';
import { RouteAndViewport } from './route-and-viewport';
import { RouteOnly } from './route-only';

@route({
  routes: [
    { path: ['', 'route-only'], component: RouteOnly },
    { path: 'route-and-viewport', component: RouteAndViewport },
  ],
})
export class MyApp {}

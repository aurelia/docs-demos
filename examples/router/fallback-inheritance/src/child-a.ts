import { route } from '@aurelia/router';
import { AHome } from './a-home';
import { ANotFound } from './a-not-found';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: AHome,
    },
    {
      id: 'nf',
      path: ['missing', 'gone'],
      component: ANotFound,
    },
  ],
  fallback: 'nf', // the route id
})
export class ChildA {}

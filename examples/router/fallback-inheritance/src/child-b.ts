import { route } from '@aurelia/router';
import { BHome } from './b-home';

// no fallback, so the fallback of the root applies
@route({
  routes: [
    {
      path: ['', 'home'],
      component: BHome,
    },
  ],
})
export class ChildB {}

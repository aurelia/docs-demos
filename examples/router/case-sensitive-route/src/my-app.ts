import { route } from '@aurelia/router';
import { About } from './about';
import { Home } from './home';
import { NotFound } from './not-found';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: Home,
    },
    {
      path: 'AbOuT',
      component: About,
      caseSensitive: true,
    },
    {
      path: 'not-found',
      component: NotFound,
    },
  ],
  fallback: 'not-found',
})
export class MyApp {}

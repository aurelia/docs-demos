import { route } from '@aurelia/router';
import { ChildA } from './child-a';
import { ChildB } from './child-b';
import { NotFound } from './not-found';

@route({
  routes: [
    {
      path: 'a',
      component: ChildA,
    },
    {
      path: 'b',
      component: ChildB,
    },
    {
      path: 'missing',
      component: NotFound,
    },
  ],
  fallback: 'not-found', // the name of the custom element
})
export class MyApp {}

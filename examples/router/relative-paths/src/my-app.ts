import { route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';
import template from './my-app.html?raw';
import { NotFound } from './not-found';

@route({
  routes: [
    {
      path: ['', 'c1'],
      component: ChildOne,
    },
    {
      path: 'c2',
      component: ChildTwo,
    },
    {
      path: 'not-found',
      component: NotFound,
    },
  ],
  fallback: NotFound,
})
@customElement({ name: 'my-app', template })
export class MyApp {}

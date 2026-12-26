import { customElement } from '@aurelia/runtime-html';
import { route } from '@aurelia/router';
import template from './my-app.html?raw';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: import('./home'),
      title: 'Home',
    },
    {
      path: 'about',
      component: import('./about'),
      title: 'About',
    },
  ],
})
@customElement({ name: 'my-app', template })
export class MyApp {}

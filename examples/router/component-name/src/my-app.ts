import { customElement } from '@aurelia/runtime-html';
import { route } from '@aurelia/router';
import template from './my-app.html?raw';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: 'ho-me', // <-- assuming that Home component has the name 'ho-me'
      title: 'Home',
    },
    {
      path: 'about',
      component: 'ab-out', // <-- assuming that About component has the name 'ab-out'
      title: 'About',
    },
  ],
})
@customElement({ name: 'my-app', template })
export class MyApp {}

import { customElement } from '@aurelia/runtime-html';
import { route } from '@aurelia/router';
import template from './my-app.html?raw';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: () => {
        @customElement({ name: 'ho-me', template: '<h1>${message}</h1>' })
        class Home {
          private readonly message: string = 'Welcome to Aurelia2 router!';
        }
        return Home;
      },
      title: 'Home',
    },
    {
      path: 'about',
      component: () => {
        @customElement({ name: 'ab-out', template: '<h1>${message}</h1>' })
        class About {
          private readonly message = 'Aurelia2 router is simple';
        }
        return About;
      },
      title: 'About',
    },
  ],
})
@customElement({ name: 'my-app', template })
export class MyApp {}

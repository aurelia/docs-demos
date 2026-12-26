import { customElement } from '@aurelia/runtime-html';
import { route } from '@aurelia/router';
import template from './my-app.html?raw';

@customElement({ name: 'ho-me', template: '<h1>${message}</h1>' })
class Home {
  private readonly message: string = 'Welcome to Aurelia2 router!';
}

@customElement({ name: 'ab-out', template: '<h1>${message}</h1>' })
class About {
  private readonly message = 'Aurelia2 router is simple';
}

@route({
  routes: [
    {
      path: ['', 'home'],
      component: new Home(),
      title: 'Home',
    },
    {
      path: 'about',
      component: new About(),
      title: 'About',
    },
  ],
})
@customElement({ name: 'my-app', template })
export class MyApp {}

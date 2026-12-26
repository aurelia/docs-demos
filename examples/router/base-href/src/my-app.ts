import { resolve } from '@aurelia/kernel';
import { IRouterEvents, route } from '@aurelia/router';
import { About } from './about';
import { Home } from './home';

@route({
  routes: [
    {
      path: ['', 'home'],
      component: Home,
      title: 'Home',
    },
    {
      path: 'about',
      component: About,
      title: 'About',
    },
  ],
})
export class MyApp {
  path: string;

  constructor() {
    resolve(IRouterEvents).subscribe('au:router:navigation-end', () => {
      this.path = location.pathname;
    });
  }
}

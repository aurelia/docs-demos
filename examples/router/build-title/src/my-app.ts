import { resolve } from '@aurelia/kernel';
import { ICurrentRoute, IRouteViewModel, route } from '@aurelia/router';

@route({
  title: 'Aurelia', // <-- this is the base title
  routes: [
    {
      path: ['', 'home'],
      component: import('./components/home-page'),
      title: 'Home',
    },
    {
      path: 'about',
      component: import('./components/about-page'),
      title: 'About',
    },
  ],
})
export class MyApp implements IRouteViewModel {
  private readonly currentRoute = resolve(ICurrentRoute);
}

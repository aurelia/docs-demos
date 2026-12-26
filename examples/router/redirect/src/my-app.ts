import { route } from '@aurelia/router';
import { About } from './about';
import { Home } from './home';

@route({
  routes: [
    { path: '', redirectTo: 'home' },
    { path: 'about-us', redirectTo: 'about' },
    { path: 'about-us/:foo/:bar', redirectTo: 'about/:bar/:foo' },
    {
      path: 'home',
      component: Home,
    },
    {
      path: 'about/:p1?/:p2?',
      component: About,
    },
  ],
})
export class MyApp {}

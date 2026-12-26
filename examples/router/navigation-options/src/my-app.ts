import { resolve } from '@aurelia/kernel';
import { ICurrentRoute, IRouter, route } from '@aurelia/router';
import { Home } from './home';

@route({
  title: 'Aurelia',
  routes: [
    {
      path: ['', 'home'],
      component: Home,
      title: 'Home',
    },
  ],
})
export class MyApp {
  private readonly router = resolve(IRouter);
  private readonly currentRoute = resolve(ICurrentRoute);

  private load() {
    void this.router.load(Home);
  }

  private loadWithTitle() {
    void this.router.load(Home, { title: 'Some title' });
  }

  private loadWithTitleSeparator() {
    void this.router.load(Home, { titleSeparator: '-' });
  }

  private loadWithQueryParams() {
    // the generated URL: /home?foo=bar&fizz=buzz
    void this.router.load(
      '/home',
      {
        queryParams: {
          foo: 'bar',
          fizz: 'buzz',
        }
      }
    );
  }

  private loadWithFragment() {
    // the generated URL: /home#foobar
    void this.router.load(
      '/home',
      {
        fragment: 'foobar'
      }
    );
  }
}

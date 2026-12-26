import { IRouteConfig, RouteNode } from '@aurelia/router';

export class MyApp {
  public async getRouteConfig(_parentConfig: IRouteConfig | null, _routeNode: RouteNode | null): Promise<IRouteConfig> {
    return {
      routes: [
        {
          path: ['', 'home'],
          component: await import('./home').then((x) => x.Home),
          title: 'Home',
        },
        {
          path: 'about',
          component: await import('./about').then((x) => x.About),
          title: 'About',
        },
      ],
    };
  }
}

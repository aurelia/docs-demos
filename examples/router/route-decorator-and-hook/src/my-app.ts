import { customElement } from '@aurelia/runtime-html';
import { resolve } from '@aurelia/kernel';
import {
  ICurrentRoute,
  IRouteConfig,
  IRouteViewModel,
  route,
  RouteNode,
} from '@aurelia/router';
import { Home } from './home';
import { About } from './about';

@route({ title: 'Aurelia2' })
@customElement({
  name: 'my-app',
  template: `
<nav>
  <a href="home">Home</a>
  <a href="about">About</a>
</nav>

<p>Title: <b textcontent.bind="currentRoute.title"></b></p>

<au-viewport></au-viewport>
`
})
export class MyApp implements IRouteViewModel {
  currentRoute = resolve(ICurrentRoute);

  public getRouteConfig(
    parentConfig: IRouteConfig | null,
    routeNode: RouteNode | null
  ): IRouteConfig {
    return {
      routes: [Home, About],
    };
  }
}

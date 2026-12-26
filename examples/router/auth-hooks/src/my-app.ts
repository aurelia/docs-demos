import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { IAuthenticationService } from './authentication-service';
import { Home } from './home';
import { About } from './about';
import { Login } from './login';
import { Forbidden } from './forbidden';
import { Restricted } from './restricted';

@route({
  routes: [
    { path: '', redirectTo: 'home' },
    {
      path: 'home',
      component: Home,
    },
    {
      path: 'login',
      component: Login,
    },
    {
      path: 'forbidden',
      component: Forbidden,
    },
    {
      path: 'about',
      component: About,
      data: {
        claim: { type: 'read', resource: 'foo' },
      },
    },
    {
      path: 'restricted',
      component: Restricted,
      data: {
        claim: { type: 'manage', resource: 'foo' },
      },
    },
  ],
})
export class MyApp {
  private readonly authService: IAuthenticationService = resolve(IAuthenticationService);
  private readonly router: IRouter = resolve(IRouter);

  logout() {
    this.authService.logout();
    void this.router.load('home');
  }
}

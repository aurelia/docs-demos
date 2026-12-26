import { resolve } from '@aurelia/kernel';
import { IRouter, IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { IAuthenticationService } from './authentication-service';

export class Login implements IRouteViewModel {
  private readonly authService: IAuthenticationService = resolve(IAuthenticationService);
  private readonly router: IRouter = resolve(IRouter);
  private returnUrl: string;

  loading(_params: Params, next: RouteNode) {
    this.returnUrl = next.queryParams.get('return_url') ?? 'home';
  }

  login(user: string) {
    this.authService.login(user);
    void this.router.load(this.returnUrl);
  }
}

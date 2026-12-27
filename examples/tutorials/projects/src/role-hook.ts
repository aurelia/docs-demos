import { resolve } from '@aurelia/kernel';
import { lifecycleHooks } from '@aurelia/runtime-html';
import { IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { IStore } from '@aurelia/state';
import { AppState } from './state/app-state';

@lifecycleHooks()
export class RoleHook {
  private readonly store = resolve(IStore) as IStore<AppState>;

  canLoad(_viewModel: IRouteViewModel, _params: Params, next: RouteNode): boolean | string {
    const requiredRoles = next.data?.roles as string[] | undefined;
    const fallbackRoute = (next.data?.fallbackRoute as string | undefined) ?? 'forbidden';

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const state = this.store.getState();
    const userRoles = state.user?.roles ?? [];
    const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));

    return hasRequiredRole ? true : fallbackRoute;
  }
}

import { resolve } from '@aurelia/kernel';
import { IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { customElement, IPlatform } from '@aurelia/runtime-html';

@customElement({
  name: 'c-one',
  template: `c1 \${id}`,
})
export class ChildOne implements IRouteViewModel {

  private readonly platform: IPlatform = resolve(IPlatform);
  private id: string;

  public loading(params: Params) {
    this.id = params.id;
  }

  public canUnload(next: RouteNode | null, current: RouteNode): boolean {
    const from = current.computeAbsolutePath();
    const to = next?.computeAbsolutePath() ?? 'another page';
    return this.platform.window.confirm(
      `Do you want to navigate from '${from}' to '${to}'?`
    );
  }
}

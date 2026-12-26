import { IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';
import { entries } from './log';

@customElement({
  name: 'c-two',
  template: `c2 \${id}`,
})
export class ChildTwo implements IRouteViewModel {
  private id: string;

  public loading(params: Params) {
    this.id = params.id;
  }

  public unloading(next: RouteNode | null): void {
    const message = `unloading for the next route: ${next?.computeAbsolutePath() ?? 'another page'}`;
    console.log(message);
    entries.push(message);
  }
}

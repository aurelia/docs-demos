import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({
  name: 'c-two',
  template: `c2 \${msg}`,
})
export class ChildTwo implements IRouteViewModel {
  private id: number;
  private msg: string;
  public canLoad(params: Params): boolean {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id % 2 != 0) return false;
    this.id = id;
    return true;
  }
  public loading() {
    this.msg = `loaded with id: ${this.id}`;
  }
}

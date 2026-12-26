import { resolve } from '@aurelia/kernel';
import { ICurrentRoute } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({
  name: 'c-two',
  template: `c2 URL: \${currentRoute.url}`,
})
export class ChildTwo {
  private readonly currentRoute = resolve(ICurrentRoute);
}

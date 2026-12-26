import { customElement } from '@aurelia/runtime-html';
import template from './about.html?raw';

@customElement({ name: 'ab-out', template })
export class About {
  private readonly message = 'Aurelia2 router is simple';
}

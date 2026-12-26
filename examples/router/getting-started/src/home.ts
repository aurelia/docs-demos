import { customElement } from '@aurelia/runtime-html';
import template from './home.html?raw';

@customElement({ name: 'ho-me', template })
export class Home {
  private readonly message: string = 'Welcome to Aurelia2 router!';
}

import { route } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@route('contact')
@customElement({ name: 'con-tact', template: '<h1>${message}</h1>' })
export class Contact {
  private readonly message = 'This component defines only its path, no title';
}

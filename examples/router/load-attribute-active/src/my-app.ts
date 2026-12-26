import { route } from '@aurelia/router';
import { Foo } from './foo';

@route({
  routes: [{ id: 'foo', path: 'foo/:id', component: Foo }],
})
export class MyApp {
  private active1: boolean;
  private active2: boolean;
}

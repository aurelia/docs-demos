import { route } from '@aurelia/router';
import { NotReserved } from './not-reserved';
import { OneComponent } from './one-component';
import { TwoComponents } from './two-components';

@route({
  routes: [
    { path: ['', 'one-component'], component: OneComponent },
    { path: 'two-components', component: TwoComponents },
    { path: 'not-reserved', component: NotReserved },
  ],
})
export class MyApp {}

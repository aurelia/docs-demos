import { route } from '@aurelia/router';
import { CeOne } from './ce-one';
import { CeTwo } from './ce-two';

@route({
  routes: [
    { path: ['', 'ce-one'], component: CeOne },
    { path: 'foo/:id?', component: CeTwo },
  ],
})
export class MyApp {}

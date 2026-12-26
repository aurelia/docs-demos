import { route } from '@aurelia/router';
import { Product } from './product';
import { Products } from './products';

@route({
  routes: [
    {
      path: ['', 'products'],
      component: Products,
    },
    {
      path: 'product/:id?',
      component: Product,
    },
  ],
})
export class MyApp {}

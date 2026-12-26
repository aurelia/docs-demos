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
      id: 'foo',
      path: ['product/:id', 'product/:id/*rest'],
      component: Product,
    },
  ],
})
export class MyApp {}

import Aurelia from 'aurelia';
import { RouterConfiguration } from '@aurelia/router';
import { About } from './about';
import { Home } from './home';
import { MyApp } from './my-app';

Aurelia
  .register(
    RouterConfiguration,

    // component registrations
    Home,
    About,
  )
  .app(MyApp)
  .start();

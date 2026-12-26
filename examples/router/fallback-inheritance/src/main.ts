import Aurelia from 'aurelia';
import { RouterConfiguration } from '@aurelia/router';
import { MyApp } from './my-app';
import { NotFound } from './not-found';

Aurelia
  .register(RouterConfiguration, NotFound)
  .app(MyApp)
  .start();

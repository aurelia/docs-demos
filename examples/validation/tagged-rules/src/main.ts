import Aurelia from 'aurelia';
import { ValidationConfiguration } from '@aurelia/validation';
import { MyApp } from './my-app';

Aurelia
  .register(ValidationConfiguration)
  .app(MyApp)
  .start();

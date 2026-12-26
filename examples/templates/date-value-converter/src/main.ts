import Aurelia from 'aurelia';
import { DateValueConverter } from './date-value-converter';
import { MyApp } from './my-app';

Aurelia
  .register(DateValueConverter)
  .app(MyApp)
  .start();

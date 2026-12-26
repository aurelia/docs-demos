import Aurelia from 'aurelia';
import { BsBindingCommand } from './bs-binding-command';
import { DotSeparatedAttributePattern } from './dot-separated-attribute-pattern';
import { MyApp } from './my-app';

Aurelia
  .register(BsBindingCommand, DotSeparatedAttributePattern)
  .app(MyApp)
  .start();

import Aurelia from 'aurelia';
import { ValidationHtmlConfiguration } from '@aurelia/validation-html';
import { MyApp } from './my-app';
import template from './validation-container-template.html?raw';

Aurelia
  .register(ValidationHtmlConfiguration.customize((options) => {
    options.SubscriberCustomElementTemplate = template;
  }))
  .app(MyApp)
  .start();

import Aurelia from 'aurelia';
import { ValidationI18nConfiguration } from '@aurelia/validation-i18n';
import { I18nConfiguration } from '@aurelia/i18n';
import { MyApp } from './my-app';
import * as en from "./locales/en.json";
import * as de from "./locales/de.json";
import * as enMessages from "./locales/en-messages.json";
import * as deMessages from "./locales/de-messages.json";

Aurelia
  .register(
    I18nConfiguration.customize((options) => {
      options.initOptions = {
        resources: {
          en: { translation: en, messages: enMessages },
          de: { translation: de, messages: deMessages },
        }
      };
    }),
    ValidationI18nConfiguration.customize((options) => {
      options.DefaultNamespace = 'messages';
      options.DefaultKeyPrefix = 'validation';
    })
  )
  .app(MyApp)
  .start();

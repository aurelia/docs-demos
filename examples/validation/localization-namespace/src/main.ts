import Aurelia from 'aurelia';
import { ValidationI18nConfiguration } from '@aurelia/validation-i18n';
import { I18nConfiguration } from '@aurelia/i18n';
import { MyApp } from './my-app';
import * as en from "./locales/en.json";
import * as de from "./locales/de.json";
import * as enValidation from "./locales/en-validation.json";
import * as deValidation from "./locales/de-validation.json";

Aurelia
  .register(
    I18nConfiguration.customize((options) => {
      options.initOptions = {
        resources: {
          en: { translation: en, validation: enValidation },
          de: { translation: de, validation: deValidation },
        }
      };
    }),
    ValidationI18nConfiguration.customize((options) => {
      options.DefaultNamespace = 'validation';
    })
  )
  .app(MyApp)
  .start();

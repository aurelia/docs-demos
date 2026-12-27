import Aurelia from 'aurelia';
import { RouterConfiguration } from '@aurelia/router';
import { I18nConfiguration } from '@aurelia/i18n';
import { ValidationI18nConfiguration } from '@aurelia/validation-i18n';
import { DialogConfigurationStandard } from '@aurelia/dialog';
import { StateDefaultConfiguration } from '@aurelia/state';
import { MyApp } from './my-app';
import { RoleHook } from './role-hook';
import { IProjectDialogService } from './services/dialog-service';
import { enGB } from './locales/en-gb';
import { enUS } from './locales/en-us';
import { initialState } from './state/app-state';
import { appReducer } from './state/handlers';
import './dialogs/dialog.css';

Aurelia
  .register(
    RouterConfiguration.customize({ activeClass: 'is-active' }),
    RoleHook,
    I18nConfiguration.customize(options => {
      options.initOptions = {
        resources: {
          'en-GB': { translation: enGB },
          'en-US': { translation: enUS }
        },
        lng: 'en-GB',
        fallbackLng: 'en-GB',
        interpolation: {
          escapeValue: false
        }
      };
    }),
    ValidationI18nConfiguration.customize(options => {
      options.DefaultNamespace = 'translation';
      options.DefaultKeyPrefix = 'validation';
    }),
    DialogConfigurationStandard,
    IProjectDialogService,
    StateDefaultConfiguration.init(initialState, appReducer)
  )
  .app(MyApp)
  .start();

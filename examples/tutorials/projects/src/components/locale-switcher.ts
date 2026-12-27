import { resolve } from '@aurelia/kernel';
import { IStore } from '@aurelia/state';
import { I18N } from '@aurelia/i18n';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

export class LocaleSwitcher {
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;
  private readonly i18n = resolve(I18N);

  locales = ['en-GB', 'en-US'];

  get currentLocale(): string {
    return this.store.getState().locale;
  }

  async setLocale(locale: string): Promise<void> {
    await this.i18n.setLocale(locale);
    this.store.dispatch({ type: 'locale/set', locale });
    localStorage.setItem('locale', locale);
  }

  async binding(): Promise<void> {
    const savedLocale = localStorage.getItem('locale');
    if (savedLocale && this.locales.includes(savedLocale)) {
      await this.setLocale(savedLocale);
    }
  }
}

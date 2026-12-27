import { IStore } from '@aurelia/state';
import { resolve } from '@aurelia/kernel';
import { I18N } from '@aurelia/i18n';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

export class AuthStatus {
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;
  private readonly i18n = resolve(I18N);

  get user() {
    return this.store.getState().user;
  }

  get signedInMessage(): string {
    const user = this.user;
    if (!user) return '';
    return this.i18n.tr('dashboard.signedInAs', { name: user.name });
  }

  toggleAdmin(): void {
    this.store.dispatch({ type: 'user/toggleRole', role: 'admin' });
  }
}

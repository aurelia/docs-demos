import { I18N } from '@aurelia/i18n';
import { resolve } from '@aurelia/kernel';
import { IRouterEvents, type IRouteViewModel, type Routeable } from '@aurelia/router';

export class MyApp implements IRouteViewModel {
  static title: string = 'Aurelia';
  static routes: Routeable[] = [
    {
      path: ['', 'home'],
      component: import('./components/home-page'),
      title: 'Home',
      data: {
        i18n: 'routes.home'
      }
    },
    {
      path: 'about',
      component: import('./components/about-page'),
      title: 'About us',
      data: {
        i18n: 'routes.about'
      }
    }
  ];

  private readonly i18n = resolve(I18N);
  private documentTitle: string;

  constructor() {
    resolve(IRouterEvents).subscribe('au:router:navigation-end', () => {
      this.documentTitle = document.title;
    });
  }

  async setLocale(locale: string) {
    await this.i18n.setLocale(locale);
    this.documentTitle = document.title;
  }
}

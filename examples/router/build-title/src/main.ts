import { RouterConfiguration, Transition } from '@aurelia/router';
import { Aurelia, StandardConfiguration } from '@aurelia/runtime-html';
import { MyApp as component } from './my-app';

(async function () {
  const host = document.querySelector<HTMLElement>('my-app');
  const au = new Aurelia();
  au.register(
    StandardConfiguration,
    RouterConfiguration.customize({
      buildTitle(tr: Transition) {
        return tr.routeTree.root.getTitle(' - ') ?? 'Aurelia';
      },
    }),
  );
  au.app({ host, component });
  await au.start();
})().catch(console.error);

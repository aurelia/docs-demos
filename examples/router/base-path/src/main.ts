import { Registration } from '@aurelia/kernel';
import { RouterConfiguration } from '@aurelia/router';
import { Aurelia, StandardConfiguration } from '@aurelia/runtime-html';
import { ITenant, MyApp as component } from './my-app';

(async function () {
  // this is '/', '/app', or '/TENANT_NAME/app', and the path of a page can follow
  const path = location.pathname;
  const tenant =
    (!/^\/app(\/|$)/.test(path) && path != '/'
      ? path.split('/')[1]
      : null) ?? 'none';
  const basePath = tenant === 'none' ? '/app' : `/${tenant}/app`;
  const host = document.querySelector<HTMLElement>('my-app');
  const au = new Aurelia();
  au.register(
    StandardConfiguration,
    RouterConfiguration.customize({
      basePath,
    }),
    Registration.instance(ITenant, tenant) // <-- this is just to inject the tenant name in the `my-app.ts`
  );
  au.app({ host, component });
  await au.start();
})().catch(console.error);

import { customElement } from '@aurelia/runtime-html';
import { resolve } from '@aurelia/kernel';
import { ICurrentRoute, route } from '@aurelia/router';
import { Home } from './home';
import { About } from './about';
import { Contact } from './contact';

@route({
  routes: [
    Home,
    { path: 'about-us', component: About, title: 'About us' },
    Contact,
  ],
})
@customElement({
  name: 'my-app',
  template: `
<nav>
  <a href="home">Home</a>
  <a href="about-us">About</a>
  <a href="contact">Contact</a>
</nav>

<p>Title: <b textcontent.bind="currentRoute.title"></b></p>

<au-viewport></au-viewport>
`
})
export class MyApp {
  currentRoute = resolve(ICurrentRoute);
}

import { CustomElement, customElement, CustomElementDefinition } from '@aurelia/runtime-html';
import { route } from '@aurelia/router';
import template from './my-app.html?raw';

class Home {
  private readonly message: string = 'Welcome to Aurelia2 router!';
}
const homeDefn = CustomElementDefinition.create(
  { name: 'ho-me', template: '<h1>${message}</h1>' },
  Home
);
CustomElement.define(homeDefn, Home);

class About {
  private readonly message = 'Aurelia2 router is simple';
}
const aboutDefn = CustomElementDefinition.create(
  { name: 'ab-out', template: '<h1>${message}</h1>' },
  About
);
CustomElement.define(aboutDefn, About);

@route({
  routes: [
    {
      path: ['', 'home'],
      component: homeDefn,
      title: 'Home',
    },
    {
      path: 'about',
      component: aboutDefn,
      title: 'About',
    },
  ],
})
@customElement({ name: 'my-app', template })
export class MyApp {}

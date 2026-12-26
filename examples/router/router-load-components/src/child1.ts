import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { CustomElement, customElement } from '@aurelia/runtime-html';

@customElement({ name: 'gc-11', template: 'gc11' })
class GrandChildOneOne {}

@customElement({ name: 'gc-12', template: 'gc12' })
class GrandChildOneTwo {}

@route({
  routes: [
    { path: ['', 'gc11'], component: GrandChildOneOne },
    { path: 'gc12', component: GrandChildOneTwo },
  ],
})
@customElement({
  name: 'c-one',
  template: `c1 <br>
  <nav>
    <button click.trigger="loadClass()">GrandChildOneTwo (class)</button><br>
    <button click.trigger="loadDefinition()">GrandChildOneOne (definition)</button><br>
    <button click.trigger="loadFunction()">GrandChildOneTwo (function)</button><br>
    <button click.trigger="loadPromise()">GrandChildOneOne (promise)</button>
  </nav>
  <br>
  <au-viewport></au-viewport>`,
})
export class ChildOne {
  private readonly router = resolve(IRouter);

  private loadClass() {
    void this.router.load(GrandChildOneTwo, { context: this });
  }

  private loadDefinition() {
    void this.router.load(
      CustomElement.getDefinition(GrandChildOneOne),
      { context: this }
    );
  }

  private loadFunction() {
    void this.router.load(() => GrandChildOneTwo, { context: this });
  }

  private loadPromise() {
    void this.router.load(Promise.resolve({ GrandChildOneOne }), { context: this });
  }
}

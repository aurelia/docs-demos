import { resolve } from '@aurelia/kernel';
import { IRouter, route } from '@aurelia/router';
import { CustomElement } from '@aurelia/runtime-html';
import { ChildOne } from './child1';
import { ChildTwo } from './child2';

@route({
  routes: [
    {
      path: 'c1',
      component: ChildOne,
    },
    {
      path: 'c2',
      component: ChildTwo,
    },
  ],
})
export class MyApp {
  private readonly router = resolve(IRouter);

  private loadClass() {
    void this.router.load(ChildOne);
  }

  private loadClasses() {
    void this.router.load([ChildOne, ChildTwo]);
  }

  private loadDefinition() {
    void this.router.load(CustomElement.getDefinition(ChildOne));
  }

  private loadDefinitions() {
    void this.router.load([
      CustomElement.getDefinition(ChildOne),
      CustomElement.getDefinition(ChildTwo)
    ]);
  }

  private loadFunction() {
    void this.router.load(() => ChildOne);
  }

  private loadFunctions() {
    void this.router.load([() => ChildOne, () => ChildTwo]);
  }

  private loadImport() {
    void this.router.load(import('./child1')); // uses the first component among the named exports, in alphabetical order, or else the default export
  }

  private loadImports() {
    void this.router.load([
      import('./child1'),
      import('./child2').then(m => m.ChildTwo) // selective import
    ]);
  }
}

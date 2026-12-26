import { IRouteViewModel, Params } from '@aurelia/router';
import { customElement } from '@aurelia/runtime-html';

@customElement({
  name: 'ce-two',
  template: `ce2 <br>
  instance: \${instance} <br>
  activation: \${activation} <br>
  id: \${id}`,
})
export class CeTwo implements IRouteViewModel {
  private static instances: number = 0;
  private static activations: number = 0;
  private readonly instance: number = ++CeTwo.instances;
  private activation: number;
  private id: string;

  canLoad(params: Params): boolean {
    this.id = params.id;
    this.activation = ++CeTwo.activations;
    return true;
  }
}

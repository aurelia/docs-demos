import { Params } from '@aurelia/router';

export class Foo {
  private id: string;

  loading(params: Params) {
    this.id = params.id;
  }
}

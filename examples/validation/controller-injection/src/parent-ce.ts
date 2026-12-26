import { customElement } from '@aurelia/runtime-html';
import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { ChildCe } from './child-ce';
import template from './parent-ce.html?raw';
import { Person } from './person';

@customElement({ name: 'parent-ce', template, dependencies: [ChildCe] })
export class ParentCe {
  // new instance of validation controller; let us name it c1
  private controller = resolve(newInstanceForScope(IValidationController));
  private person = new Person();

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required();
  }

  async submit() {
    await this.controller.validate();
  }
}

import { newInstanceForScope, newInstanceOf, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { name?: string; age?: number } = {};
  validationController1 = resolve(newInstanceForScope(IValidationController));
  validationController2 = resolve(newInstanceOf(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required()
      .ensure('age')
        .required();
  }

  async validate1() {
    await this.validationController1.validate();
  }

  async validate2() {
    await this.validationController2.validate();
  }
}

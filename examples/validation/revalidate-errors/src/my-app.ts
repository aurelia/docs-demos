import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { age?: number } = {};
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('age')
        .required()
        .min(42);
  }

  async validate() {
    await this.validationController.validate();
  }

  async revalidate() {
    await this.validationController.revalidateErrors();
  }
}

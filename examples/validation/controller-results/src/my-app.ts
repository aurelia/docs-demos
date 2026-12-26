import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { name?: string; age?: number } = {};
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required()
      .ensure('age')
        .required();
  }

  async submit() {
    await this.validationController.validate();
  }
}

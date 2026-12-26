import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules, ValidationResult } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { age?: number } = {};
  validationController = resolve(newInstanceForScope(IValidationController));
  result: ValidationResult | null = null;

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('age')
        .required();
  }

  async validate() {
    await this.validationController.validate();
    this.result = null; // validate() also removes the added error
  }

  async revalidate() {
    await this.validationController.revalidateErrors();
  }

  addError() {
    this.result = this.validationController.addError('Some critical error', this.person);
  }

  removeError() {
    this.validationController.removeError(this.result);
    this.result = null;
  }
}

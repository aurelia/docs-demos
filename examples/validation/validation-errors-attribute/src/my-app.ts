import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController, ValidationResultTarget } from '@aurelia/validation-html';

export class MyApp {
  person: { name?: string; age?: number; address?: string; city?: string } = {};
  validationController = resolve(newInstanceForScope(IValidationController));
  nameErrors: ValidationResultTarget[];
  ageErrors: ValidationResultTarget[];
  errors: ValidationResultTarget[];

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required()
      .ensure('age')
        .required()
      .ensure('address')
        .required()
      .ensure('city')
        .required();
  }

  async submit() {
    await this.validationController.validate();
  }
}

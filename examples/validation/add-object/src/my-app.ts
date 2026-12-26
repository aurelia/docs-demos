import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  company: { city?: string } = {};
  person: { name?: string; age?: number } = {}; // the view doesn't use this object
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.company)
      .ensure('city')
        .required();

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

  addObject() {
    this.validationController.addObject(this.person);
  }

  removeObject() {
    this.validationController.removeObject(this.person);
  }
}

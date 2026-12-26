import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { personRules } from './model-based-rules';
import { Person } from './person';

export class MyApp {
  person = new Person();
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules.applyModelBasedRules(Person, personRules);
  }

  async submit() {
    await this.validationController.validate();
  }
}

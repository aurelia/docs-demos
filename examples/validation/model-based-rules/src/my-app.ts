import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules, ValidateInstruction, ValidationResult } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { personRules } from './model-based-rules';
import { Person } from './person';

export class MyApp {
  person = new Person();
  validationController = resolve(newInstanceForScope(IValidationController));
  results: ValidationResult[] = [];
  taggedResults: ValidationResult[] = [];

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules.applyModelBasedRules(Person, personRules);
  }

  async submit() {
    this.results = (await this.validationController.validate()).results;
    this.taggedResults = (await this.validationController.validate(
      new ValidateInstruction(this.person, undefined, undefined, 'tag')
    )).results;
  }
}

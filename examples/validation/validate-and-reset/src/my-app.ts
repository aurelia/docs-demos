import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidateable, IValidationRules, ValidateInstruction } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { name?: string; age?: number } = {};
  company: { city?: string } = {};
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required()
      .ensure('age')
        .required();

    validationRules
      .on(this.company)
      .ensure('city')
        .required();
  }

  async validate() {
    await this.validationController.validate();
  }

  async validatePerson() {
    await this.validationController.validate(new ValidateInstruction(this.person));
  }

  async validateName() {
    await this.validationController.validate(new ValidateInstruction(this.person, 'name'));
  }

  reset() {
    this.validationController.reset();
  }

  resetPerson() {
    this.validationController.reset(new ValidateInstruction<IValidateable>(this.person));
  }

  resetName() {
    this.validationController.reset(new ValidateInstruction<IValidateable>(this.person, 'name'));
  }
}

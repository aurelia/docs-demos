import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { Person } from './person';

export class MyApp {
  manual = new Person();
  blur = new Person();
  focusoutOnElement = new Person();
  blurOnElement = new Person();
  change = new Person();
  changeOrBlur = new Person();
  changeOrFocusout = new Person();
  validationController = resolve(newInstanceForScope(IValidationController));

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    const people = [
      this.manual, this.blur, this.focusoutOnElement, this.blurOnElement,
      this.change, this.changeOrBlur, this.changeOrFocusout,
    ];
    for (const person of people) {
      validationRules
        .on(person)
        .ensure('name')
          .required()
          .maxLength(5)
          .matches(/foo/);
    }
  }

  async submit() {
    await this.validationController.validate();
  }
}

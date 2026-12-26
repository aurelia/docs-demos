import { newInstanceForScope, resolve } from 'aurelia';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  address = { line1: '' };
}

export class MyApp {
  person = new Person();
  target = Math.floor(Math.random() * 100);
  guess: string;
  private attempt = 0;

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
      .ensure("address.line1")
        .displayName("First line of address")
        .required()

      .on(this)
      .ensure('guess')
        .displayName(() => `Attempt ${++this.attempt}`)
        .equals(this.target.toString())
          .withMessage('${$displayName} is incorrect.');
  }

  submit() {
    return this.validationController.validate();
  }
}

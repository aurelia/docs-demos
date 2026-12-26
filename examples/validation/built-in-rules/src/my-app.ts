import { newInstanceForScope, resolve } from 'aurelia';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  name: string;
  age: number;
  email: string;
  pets: string[] = [];
}

export class MyApp {
  // One person for each rule, so that the rules can be compared.
  required = new Person();
  matches = new Person();
  email = new Person();
  minLength = new Person();
  maxLength = new Person();
  minItems = new Person();
  maxItems = new Person();
  min = new Person();
  max = new Person();
  range = new Person();
  between = new Person();
  equals = new Person();

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.required)
      .ensure('name')
        .required()

      .on(this.matches)
      .ensure('name')
        .matches(/foo/)

      .on(this.email)
      .ensure('email')
        .email()

      .on(this.minLength)
      .ensure('name')
        .minLength(5)

      .on(this.maxLength)
      .ensure('name')
        .maxLength(5)

      .on(this.minItems)
      .ensure('pets')
        .minItems(3)

      .on(this.maxItems)
      .ensure('pets')
        .maxItems(3)

      .on(this.min)
      .ensure('age')
        .min(42)

      .on(this.max)
      .ensure('age')
        .max(42)

      .on(this.range)
      .ensure('age')
        .range(42, 84)

      .on(this.between)
      .ensure('age')
        .between(42, 84)

      .on(this.equals)
      .ensure('name')
        .equals('John Doe');
  }

  submit() {
    return this.validationController.validate();
  }
}

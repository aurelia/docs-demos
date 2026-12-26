import { newInstanceForScope, resolve } from 'aurelia';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  age = 17;
  guardianName: string;
}

export class MyApp {
  person = new Person();

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
        .ensure("guardianName")
          .required()
          .when((p) => p.age < 18 ); // guardianName is required for a minor
  }

  submit() {
    return this.validationController.validate();
  }
}

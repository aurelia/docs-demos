import { newInstanceForScope, resolve } from 'aurelia';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  name = 'Bar';
  age = 41;
}

export class MyApp {
  person = new Person();

  constructor(
    public validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
        .ensureObject()
          .satisfies((p: any) => p.name === 'Foo' && p.age === 42)
            .withMessage('The person must be Foo and 42 years old.');
    validationController.addObject(this.person);
  }

  submit() {
    return this.validationController.validate();
  }
}

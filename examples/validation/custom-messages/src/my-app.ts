import { newInstanceForScope, resolve } from 'aurelia';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  name = 'Jane';
  age: number;
  address = { line1: '', line2: '' };
}

export class MyApp {
  person = new Person();

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
      .ensure((p) => p.address.line1)
        .required()
          .withMessage("Enter the address line1 to continue.")
        .maxLength(7)
          .withMessage("The address line1 is too long.")

      // message templates
      .ensure('address.line2')
        .displayName('Address line2')
        .required()
          .withMessage("Enter the ${$displayName} as well as the ${$getDisplayName('name')}.")
      .ensure('name')
        .required()
          .withMessage('The property ${$propertyName} is required.')
      .ensure('age')
        .required()
        .range(42, 84)
          .withMessage("${$object.name}'s ${$displayName} ${$value} is not between ${$rule.min} and ${$rule.max}.");
  }

  submit() {
    return this.validationController.validate();
  }
}

import { newInstanceForScope, resolve } from 'aurelia';
import { BaseValidationRule, IValidationRules, validationRule } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

@validationRule({
  aliases: [
    { name: 'key1', defaultMessage: `Message1` },
    { name: 'key2', defaultMessage: `Message2` },
  ]
})
class CustomRule extends BaseValidationRule {
  execute(value: string) {
    return value !== 'John Doe';
  }
}

class Person {
  name: string;
  age: number;
}

export class MyApp {
  person = new Person();
  person1 = new Person();
  person2 = new Person();

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
      .ensure('name')
        .required()
          .withMessageKey('foobar')
      .ensure('age')
        .required()

      .on(this.person1)
      .ensure('name')
        .satisfiesRule(new CustomRule())
          .withMessageKey('key1')

      .on(this.person2)
      .ensure('name')
        .satisfiesRule(new CustomRule())
          .withMessageKey('key2');
  }

  submit() {
    return this.validationController.validate();
  }
}

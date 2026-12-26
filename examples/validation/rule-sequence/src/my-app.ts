import { newInstanceForScope, resolve } from 'aurelia';
import { BaseValidationRule, IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

const requests: string[] = [];

// Stands in for a rule that asks a server.
class UniqueRule extends BaseValidationRule {
  execute(value: string) {
    requests.push(value);
    return !['a@a.com', 'test@example.com'].includes(value);
  }
}

class Person {
  email: string;
}

export class MyApp {
  person = new Person();
  requests = requests;

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person)
        .ensure('email')
          .required()
          .email()
          .then()
          .satisfiesRule(new UniqueRule())
            .withMessage('${$value} is not unique.');
  }

  submit() {
    return this.validationController.validate();
  }
}

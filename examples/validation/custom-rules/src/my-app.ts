import { newInstanceForScope, resolve } from 'aurelia';
import { BaseValidationRule, IValidateable, IValidationRules, RangeRule } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

class Person {
  name: string;
  age: number;
}

const testNames = [ "John Doe", "Max Mustermann" ];

class NotTestName extends BaseValidationRule {
  public constructor(
    private testNames: string[],
  ) {
    super();
  }
  public execute(value: any, _object?: IValidateable): boolean {
    return !this.testNames.includes(value);
  }
}

class IntegerRangeRule extends RangeRule {
  public execute(value: any, object?: IValidateable): boolean {
    return value === null
    || value === undefined
    || (Number.isInteger(Number(value))
      && (this.isInclusive
        ? value >= this.min && value <= this.max
        : value > this.min && value < this.max
      ));
  }
}

export class MyApp {
  person1 = new Person();
  person2 = new Person();

  constructor(
    private validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    validationRules
      .on(this.person1)
      .ensure('name')
        .satisfies((name) => !testNames.includes(name))

      .on(this.person2)
      .ensure('name')
        .satisfiesRule(new NotTestName(testNames))
      .ensure('age')
        .satisfiesRule(new IntegerRangeRule(true, { min: 42, max: 84 }));
  }

  submit() {
    return this.validationController.validate();
  }
}

import { resolve } from '@aurelia/kernel';
import { IValidationRules, IValidator, ValidateInstruction, ValidationResult } from '@aurelia/validation';

export class MyApp {
  person = { name: 'Ada', age: 12 };
  validator = resolve(IValidator);
  runs: { title: string; results: ValidationResult[] }[] = [];

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      // default tag, with specific tags on property rules
      .on(this.person)
        .ensure('name')
          .minLength(42)
            .tag('ruleset1')
          .minLength(84)
            .tag('ruleset2')
        .ensure('age')
          .min(42)

      // specific tags on object
      .on(this.person, 'ruleset1')
        .ensure('name')
          .minLength(5)
      .on(this.person, 'ruleset2')
        .ensure('age')
          .min(18);
  }

  async submit() {
    const { person, validator } = this;

    this.runs = [
      {
        title: 'Default tag',
        results: await validator.validate(new ValidateInstruction(person)),
      },
      {
        title: 'Default tag, only the name',
        results: await validator.validate(new ValidateInstruction(person, 'name')),
      },
      {
        title: 'Object tag: ruleset1',
        results: await validator.validate(new ValidateInstruction(person, undefined, undefined, 'ruleset1')),
      },
      {
        title: 'Object tag: ruleset2',
        results: await validator.validate(new ValidateInstruction(person, undefined, undefined, 'ruleset2')),
      },
      {
        title: 'Property tag: ruleset1',
        results: await validator.validate(new ValidateInstruction(person, 'name', undefined, undefined, 'ruleset1')),
      },
      {
        title: 'Property tag: ruleset2',
        results: await validator.validate(new ValidateInstruction(person, 'name', undefined, undefined, 'ruleset2')),
      },
    ];
  }
}

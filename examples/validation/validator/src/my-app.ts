import { resolve } from 'aurelia';
import { IValidationRules, IValidator, ValidateInstruction } from '@aurelia/validation';

class Person {
  name: string;
}

export class MyApp {

  private person: Person;
  private errors: string[];

  public constructor(
    private validator: IValidator = resolve(IValidator),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    this.person = new Person();
    validationRules
      .on(this.person)
        .ensure("name")
          .required();
  }

  public async submit() {
    const result = await this.validator.validate(new ValidateInstruction(this.person));
    console.log(result);
    this.errors = result.filter((r) => !r.valid).map((r) => r.message);
  }
}

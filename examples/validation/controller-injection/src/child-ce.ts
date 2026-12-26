import { newInstanceOf, resolve } from '@aurelia/kernel';
import { bindable } from '@aurelia/runtime-html';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { Person } from './person';

export class ChildCe {
  @bindable person: Person;
  @bindable parentController: IValidationController;

  // the c1 instance is injected here
  private controller = resolve(IValidationController);
  // always a new instance
  private newController = resolve(newInstanceOf(IValidationController));
  private validationRules = resolve(IValidationRules);

  binding() {
    this.validationRules
      .on(this.person)
      .ensure('age')
        .required();
  }
}

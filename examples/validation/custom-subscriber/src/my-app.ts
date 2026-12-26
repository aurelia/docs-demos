import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { ResultSubscriber } from './result-subscriber';

export class MyApp {
  person: { age?: number } = {};
  validationController = resolve(newInstanceForScope(IValidationController));
  subscriber = new ResultSubscriber();

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('age')
        .required();
  }

  async validate() {
    await this.validationController.validate();
  }

  reset() {
    this.validationController.reset();
  }

  addSubscriber() {
    this.validationController.addSubscriber(this.subscriber);
  }

  removeSubscriber() {
    this.validationController.removeSubscriber(this.subscriber);
  }
}

import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController, IValidationResultPresenterService } from '@aurelia/validation-html';

export class MyApp {
  person: { name?: string; age?: number } = {};

  public constructor(
    private readonly validationController: IValidationController = resolve(newInstanceForScope(IValidationController)),
    private readonly presenter: IValidationResultPresenterService = resolve(IValidationResultPresenterService),
    validationRules: IValidationRules = resolve(IValidationRules),
  ) {
    this.validationController.addSubscriber(this.presenter);

    validationRules
      .on(this.person)
      .ensure('name')
        .required()
      .ensure('age')
        .required();
  }

  async submit() {
    await this.validationController.validate();
  }

  reset() {
    this.validationController.reset();
  }
}

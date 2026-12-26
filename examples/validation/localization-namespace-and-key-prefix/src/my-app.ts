import { I18N } from '@aurelia/i18n';
import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';

export class MyApp {
  person: { address?: string } = {};
  validationController = resolve(newInstanceForScope(IValidationController));
  i18n = resolve(I18N);

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.person)
      .ensure('address')
        .required()
        .minLength(10)
          .withMessageKey('addressLength');
  }

  async submit() {
    await this.validationController.validate();
  }
}

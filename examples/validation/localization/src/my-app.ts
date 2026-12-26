import { I18N } from '@aurelia/i18n';
import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { personRules } from './model-based-rules';

export class MyApp {
  order: { address?: string } = {};
  person: { name?: string; age?: number } = {};
  validationController = resolve(newInstanceForScope(IValidationController));
  i18n = resolve(I18N);

  constructor(validationRules: IValidationRules = resolve(IValidationRules)) {
    validationRules
      .on(this.order)
      .ensure('address')
        .required()
        .minLength(10)
          .withMessageKey('addressLength');

    validationRules.applyModelBasedRules(this.person, personRules);
  }

  async submit() {
    await this.validationController.validate();
  }
}

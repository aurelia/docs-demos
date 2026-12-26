import { ModelBasedRule } from '@aurelia/validation';

export const personRules = [
  new ModelBasedRule(
    {
      name: { rules: [ { required: { messageKey: 'nameRequired' } } ] },
      age:  { rules: [ { required: {}, range: { min: 42 } } ] }
    }
  ),
];

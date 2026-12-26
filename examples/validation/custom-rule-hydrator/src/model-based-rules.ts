import { ModelBasedRule } from "@aurelia/validation";

export const personRules = [
  new ModelBasedRule(
    {
      name: { rules: [ { required: {}, regex: { pattern: { source: 'foo\\d' } } } ] },
      age:  { rules: [ { required: { tag: 'foo' }, integerRange: { isInclusive: true, min: 42, messageKey: 'minInteger' } } ] } //<-- custom rule
    }
  ),
]

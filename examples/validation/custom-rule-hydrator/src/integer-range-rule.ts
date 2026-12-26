import { RangeRule, validationRule } from '@aurelia/validation';

@validationRule({
  aliases: [
    { name: 'minInteger', defaultMessage: '${$displayName} must be a whole number and at least ${$rule.min}.' },
  ],
})
export class IntegerRangeRule extends RangeRule {
  execute(value: any): boolean {
    return value === null
      || value === undefined
      || (Number.isInteger(Number(value))
        && (this.isInclusive
          ? value >= this.min && value <= this.max
          : value > this.min && value < this.max
        ));
  }
}

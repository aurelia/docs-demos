import { IValidationRule, ModelValidationExpressionHydrator } from "@aurelia/validation";
import { IntegerRangeRule } from './integer-range-rule';

export class CustomModelValidationHydrator extends ModelValidationExpressionHydrator {

  protected hydrateRule(ruleName: string, ruleConfig: any): IValidationRule {
    switch (ruleName) {
      case 'integerRange': //<- handle custom rule hydration
        return this.hydrateIntegerRange(ruleConfig);

      default:
        return super.hydrateRule(ruleName, ruleConfig);
    }
  }

  private hydrateIntegerRange(ruleConfig: any) {
    const rule = new IntegerRangeRule(ruleConfig.isInclusive, { min: ruleConfig.min, max: ruleConfig.max });
    this.setCommonRuleProperties(ruleConfig, rule);
    return rule;
  }
}

import { IExpressionParser } from 'aurelia';
import {
  BindingCommandInstance,
  ICommandBuildInfo,
  ListenerBindingInstruction,
  bindingCommand,
  itListenerBinding,
} from '@aurelia/template-compiler';

@bindingCommand('bs')
export class BsBindingCommand implements BindingCommandInstance {
  public ignoreAttr = true; // we fully own attributes that end with .bs

  public build(
    info: ICommandBuildInfo,
    exprParser: IExpressionParser,
  ): ListenerBindingInstruction {
    return {
      type: itListenerBinding,
      from: exprParser.parse(info.attr.rawValue, 'IsFunction'),
      to: `bs.${info.attr.target}`,
      capture: false,
      modifier: 'prevent', // call preventDefault() on the event
    };
  }
}

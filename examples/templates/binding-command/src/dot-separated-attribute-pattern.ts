import { AttrSyntax, attributePattern } from '@aurelia/template-compiler';

@attributePattern({ pattern: 'PART.PART.PART.PART', symbols: '.' })
export class DotSeparatedAttributePattern {
  public 'PART.PART.PART.PART'(rawName: string, rawValue: string, parts: readonly string[]): AttrSyntax {
    return new AttrSyntax(rawName, rawValue, `${parts[0]}.${parts[1]}.${parts[2]}`, parts[3]);
  }
}

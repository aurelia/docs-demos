import { ValidationEvent, ValidationResultsSubscriber } from '@aurelia/validation-html';

export class ResultSubscriber implements ValidationResultsSubscriber {
  events: ValidationEvent[] = [];

  handleValidationEvent(event: ValidationEvent): void {
    this.events.push(event);
  }
}

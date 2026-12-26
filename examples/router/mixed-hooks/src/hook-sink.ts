import { ILogEvent, ISink } from '@aurelia/kernel';

export const entries: string[] = [];

// Collects the log entries of the hooks, so that the view can show them.
export class HookSink implements ISink {
  handleEvent(event: ILogEvent) {
    const entry = event.toString();
    if (entry.includes('[DBG hook')) {
      entries.push(entry);
    }
  }
}

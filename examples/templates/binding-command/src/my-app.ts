export class MyApp {
  target: HTMLElement;
  handled: string[] = [];

  fire(name: string) {
    this.target.dispatchEvent(new Event(name, { cancelable: true }));
  }

  handleCustomEvent(event: Event) {
    this.handled.push(event.type);
  }
}

// A route can have several paths, and the first one of `home` is empty.
export class FirstNonEmptyValueConverter {
  toView(paths: string[]): string | undefined {
    return paths.find(path => path !== '');
  }
}

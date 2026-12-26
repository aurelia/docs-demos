# The live demos of the Aurelia 2 documentation

Every folder in `examples` is a small application that a page of the [Aurelia 2 documentation](https://docs.aurelia.io) links to. The link opens the folder on StackBlitz:

```
https://stackblitz.com/github/aurelia/docs-demos/tree/main/examples/router/redirect?file=src/my-app.ts
```

`file` is the file that the reader sees first. The folder has to be called `examples`: only then does StackBlitz give every demo a title of its own, which is the text of the card in the documentation.

## Change a demo

```bash
npm install
cd examples/router/redirect && npm start   # look at it

cd ../../..
npx playwright install chromium            # only once
npx playwright test router/redirect
npm run check                              # types, and the files that all demos share
```

A demo has the code that its page shows. If you change one, change the other: the pages are in [`docs/user-docs`](https://github.com/aurelia/aurelia/tree/master/docs/user-docs).

## Add a demo

1. Write `main.ts` and the components in `examples/<area>/<name>/src`.
2. Let `node scripts/boilerplate.mjs <area>/<name> "Its title"` write the other files. Don't edit those by hand. If all demos need something else, change the script and run it without arguments.
3. Write a test in `tests/<area>/<name>.spec.ts`. It fails if the demo writes a warning or an error to the console.
4. Link to it from the page:

   ```
   {% embed url="https://stackblitz.com/github/aurelia/docs-demos/tree/main/examples/<area>/<name>?file=src/my-app.ts" %}
   ```

## What happens by itself

- **A new Aurelia release:** the demos always install the latest one, so there is nothing to do. Every Monday, all tests run with the latest releases.
- **A change on `main`:** the tests run, and then every demo is opened on StackBlitz once. StackBlitz copies a demo when somebody opens it for the first time after a change, and that visitor would be [stuck on "Cloning repo from GitHub"](https://github.com/stackblitz/core/issues/3531).

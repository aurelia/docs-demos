// Writes the files that every demo needs and that nobody reads: package.json, index.html, tsconfig.json, and vite.config.ts.
//   node scripts/boilerplate.mjs                              all demos (they keep their titles and base URLs)
//   node scripts/boilerplate.mjs router/redirect "Redirects"  a new demo, or a new title
//   node scripts/boilerplate.mjs --check                      only checks that the files are up to date
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const examples = path.join(root, 'examples');
const own = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const args = process.argv.slice(2);
const check = args[0] === '--check';
const isDirectory = file => fs.existsSync(file) && fs.statSync(file).isDirectory();
const list = directory => fs.readdirSync(directory).filter(name => isDirectory(path.join(directory, name)));
const demos = list(examples)
  .flatMap(area => list(path.join(examples, area)).map(name => `${area}/${name}`))
  .filter(demo => isDirectory(path.join(examples, demo, 'src')));

const filesOf = directory => fs.readdirSync(directory, { withFileTypes: true, recursive: true })
  .filter(entry => entry.isFile())
  .map(entry => path.join(entry.parentPath, entry.name));

/** Packages that the reader of the page imports, and not the demo itself. */
const forTheReader = { 'validation/tutorial-starter': ['@aurelia/kernel', '@aurelia/validation', '@aurelia/validation-html'] };

/** Demos that style the whole page themselves. */
const withOwnPageStyle = ['tutorials/todo', 'tutorials/dashboard'];

/** Aurelia's Vite plugin puts a decorator on a component. Vite only compiles TypeScript, so a demo with .js files has to ask for more. */
const compilesJavaScript = demo => filesOf(path.join(examples, demo, 'src')).some(file => file.endsWith('.js'));

/** The packages that the demo imports, with the versions of this repository. */
function dependencies(demo) {
  const names = new Set(['aurelia', ...forTheReader[demo] ?? []]);
  for (const file of filesOf(path.join(examples, demo, 'src')).filter(file => /\.[jt]s$/.test(file))) {
    for (const [, name] of fs.readFileSync(file, 'utf8').matchAll(/(?:from\s+|import\s*\(?\s*)'((?:@[\w-]+\/)?[\w-]+)[^']*'/g)) names.add(name);
  }
  return Object.fromEntries([...names].sort().map(name => [name, own.dependencies[name] ?? missing(demo, name)]));
}

function missing(demo, name) {
  // The packages behind `aurelia`, such as @aurelia/kernel, come with it and always have its version.
  if (name.startsWith('@aurelia/')) return 'latest';
  throw new Error(`${demo} imports ${name}. Add it to the dependencies in package.json.`);
}

function files(demo, title, base) {
  return {
    'package.json': JSON.stringify({
      name: path.basename(demo),
      private: true,
      type: 'module',
      scripts: { start: 'vite' },
      dependencies: dependencies(demo),
      devDependencies: {
        '@aurelia/vite-plugin': own.devDependencies['@aurelia/vite-plugin'],
        vite: own.devDependencies.vite,
      },
      stackblitz: { startCommand: 'npm start' },
    }, null, 2) + '\n',

    'vite.config.ts': `import aurelia from '@aurelia/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { target: 'es2022'${compilesJavaScript(demo) ? ', include: /\\.[jt]s$/, exclude: /node_modules/' : ''} },
  plugins: [aurelia()],
});
`,

    'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": false,
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
`,

    'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <base href="${base}">
${withOwnPageStyle.includes(demo) ? '' : `    <style>
      body { margin: 1.5rem; font-family: system-ui, sans-serif; line-height: 1.5; }
      nav a { margin-right: 1rem; }
      .active { font-weight: bold; }
    </style>
`}    <script type="module" src="/src/main.ts"></script>
  </head>
  <body>
    <my-app></my-app>
  </body>
</html>
`,
  };
}

let outdated = 0;
for (const demo of !check && args[0] ? [args[0]] : demos) {
  const index = path.join(examples, demo, 'index.html');
  const html = fs.existsSync(index) ? fs.readFileSync(index, 'utf8') : '';
  const title = (!check && args[1]) || html.match(/<title>(.*)<\/title>/)?.[1];
  const base = html.match(/<base href="(.*)">/)?.[1] ?? '/';
  if (!title) throw new Error(`${demo} has no title yet: node scripts/boilerplate.mjs ${demo} "Its title"`);
  for (const [name, content] of Object.entries(files(demo, title, base))) {
    const file = path.join(examples, demo, name);
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) continue;
    outdated++;
    console.log(`${check ? 'out of date' : 'written'}: ${demo}/${name}`);
    if (!check) fs.writeFileSync(file, content);
  }
  if (check && !fs.existsSync(path.join(root, 'tests', `${demo}.spec.ts`))) { outdated++; console.log(`without a test: ${demo}`); }
}
console.log(`${!check && args[0] ? 1 : demos.length} demos, ${outdated} ${check ? 'problems' : 'files written'}`);
if (check && outdated) process.exit(1);

// Opens every demo on StackBlitz once. After a change in this repository, StackBlitz copies a demo when somebody opens it
// for the first time, and that visitor waits on a page that doesn't go on (https://github.com/stackblitz/core/issues/3531).
//   node scripts/load-on-stackblitz.mjs [branch, tag, or commit]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const ref = process.argv[2] ?? 'main';
const base = `https://stackblitz.com/github/${process.env.GITHUB_REPOSITORY ?? 'aurelia/docs-demos'}/tree/${ref}/examples`;
const demos = fs.readdirSync(path.join(root, 'tests'), { recursive: true })
  .filter(file => file.endsWith('.spec.ts'))
  .map(file => file.replace(/\\/g, '/').replace('.spec.ts', ''));
const wait = seconds => new Promise(resolve => setTimeout(resolve, seconds * 1000));

/** The page contains the files of the demo as soon as StackBlitz has copied them. */
async function isLoaded(demo) {
  const response = await fetch(`${base}/${demo}`, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(30_000) });
  const text = await response.text();
  return text.includes('"appFiles"') && text.includes('src/main.ts');
}

const failed = [];
const queue = [...demos];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let demo = queue.shift(); demo; demo = queue.shift()) {
    let loaded = false;
    for (let attempt = 0; attempt < 40 && !loaded; attempt++) {
      if (attempt > 0) await wait(5);
      loaded = await isLoaded(demo).catch(() => false);
    }
    console.log(`${loaded ? 'loaded ' : 'MISSING'} ${demo}`);
    if (!loaded) failed.push(demo);
  }
}));
console.log(`${demos.length - failed.length} of ${demos.length} demos are on StackBlitz`);
if (failed.length) process.exit(1);

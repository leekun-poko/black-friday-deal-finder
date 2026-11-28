// Checked Deals — a real Black Friday deal finder, handed in for make.fun.
//
// What the entry is: a static site under app/ listing Black Friday and Cyber Monday
// 2026 deals that were found and checked in named deals roundups on 2026-11-28, each
// with its product, store, store link, sale price, usual price and check time, with
// search and filters by category, store and discount, an honest verdict on each deal,
// and a phone layout. Put 3 or 4 screenshots of it running in screenshots/ (the first
// by name is the cover; one is a 390 x 844 phone view; shots.json says which views
// they show), then run this file.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the kit's gate): only text_max_bytes shapes the bytes;
// the others refuse an entry the scorer would refuse — more than 4 screenshots or one
// over 256 KiB, or more than 993 files and directories in app/ or 16 MiB of app files.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Checked Deals handed in: app/, screenshots/ and dossier.json written to ' + out);

// make-shots.mjs — take the entry's screenshots as real renders of the site itself.
// Starts serve.ts on a spare port, drives a headless Chromium (the binary named by
// CHROME_BIN) over the four views in shots.json, converts each PNG capture to a JPEG
// under screenshots/ with Pillow, and stops the server. Run: node make-shots.mjs
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const chrome = process.env.CHROME_BIN;
if (!chrome) throw new Error('Set CHROME_BIN to a headless Chromium binary first.');
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const port = 8093;
const server = spawn(process.execPath, ['serve.ts', '--port', String(port)], { cwd: here, stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  await sleep(900);
  mkdirSync(join(here, 'screenshots'), { recursive: true });
  for (const shot of shots) {
    const tmp = join('/tmp', shot.file.replace(/\.jpg$/, '.png'));
    execFileSync(chrome, [
      '--no-sandbox', '--hide-scrollbars',
      '--window-size=' + shot.viewport.width + ',' + shot.viewport.height,
      '--virtual-time-budget=4000',
      '--screenshot=' + tmp,
      'http://localhost:' + port + '/' + shot.path,
    ], { stdio: 'ignore' });
    execFileSync('python3', ['-c',
      'import sys; from PIL import Image; im=Image.open(sys.argv[1]).convert("RGB"); im.save(sys.argv[2], quality=82, optimize=True)',
      tmp, join(here, 'screenshots', shot.file)]);
    rmSync(tmp, { force: true });
    console.log('shot', shot.file, shot.path, shot.viewport.width + 'x' + shot.viewport.height);
  }
} finally {
  server.kill();
}
console.log('screenshots done');

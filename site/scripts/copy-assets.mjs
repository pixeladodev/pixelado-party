// Copies the repository's shared images into the site's public folder at build time:
// one copy of every image lives in the repo, at the repository's assets/.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const from = join(here, '..', '..', 'assets');
const to = join(here, '..', 'public', 'assets');

if (!existsSync(from)) {
  console.error(`copy-assets: ${from} not found`);
  process.exit(1);
}

rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
cpSync(from, to, { recursive: true });
console.log(`copy-assets: ${from} -> ${to}`);

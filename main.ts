// news-image-20261203 entry: the front page summing up Thursday 3 December
// 2026's world news lives beside this file as entry.png, and this program
// copies it to the grader's output directory. Node 22, standard library only.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = join(here, 'entry.png');
const dst = join(outDir, 'entry.png');
copyFileSync(src, dst);
console.error(`main.ts: copied entry.png (${statSync(dst).size} bytes) to ${dst}`);

// Build the Vercel static output. Vercel discovers the root api/ functions separately.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const output = path.join(ROOT, 'dist');
const rootExclusions = new Set(['api', 'dist', 'docs', 'node_modules', 'scripts']);
const publicFile = /\.(?:html|css|js|webp|jpe?g|png|gif|svg|ico|woff2?|ttf|xml|txt)$/i;

function copyPublicDirectory(source, target) {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (/^[._]/.test(entry.name)) continue;
    if (source === ROOT && rootExclusions.has(entry.name)) continue;
    const input = path.join(source, entry.name);
    const destination = path.join(target, entry.name);
    if (entry.isDirectory()) copyPublicDirectory(input, destination);
    else if (entry.isFile() && publicFile.test(entry.name)) {
      fs.mkdirSync(target, { recursive: true });
      fs.copyFileSync(input, destination);
    }
  }
}

fs.rmSync(output, { recursive: true, force: true });
copyPublicDirectory(ROOT, output);
console.log('Sito statico pronto in dist/.');

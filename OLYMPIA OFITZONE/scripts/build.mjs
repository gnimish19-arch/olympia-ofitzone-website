import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const copyTargets = ['index.html', 'css', 'js', 'assets'];
for (const entry of copyTargets) {
  const src = path.join(rootDir, entry);
  const dest = path.join(distDir, entry);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required static asset or folder: ${entry}`);
  }
  fs.cpSync(src, dest, {
    recursive: true,
    filter: (sourcePath) => !sourcePath.endsWith('.test.js'),
  });
}

console.log('Static site built cleanly into dist/');

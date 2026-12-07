import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// 1. Check JS syntax across js/ directory
const jsDir = path.join(rootDir, 'js');
const jsFiles = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js'));
for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', path.join(jsDir, file)], {
    stdio: 'inherit',
  });
}

// 2. Verify all referenced ./assets/... paths exist on disk
const filesToScan = [
  path.join(rootDir, 'index.html'),
  path.join(rootDir, 'js', 'data.js'),
];
const assetPattern = /\.\/assets\/[A-Za-z0-9._/-]+/g;
const missingAssets = [];

for (const file of filesToScan) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(assetPattern) || [];
  for (const rel of matches) {
    const abs = path.join(rootDir, rel.slice(2));
    if (!fs.existsSync(abs)) {
      missingAssets.push(`${rel} (referenced in ${path.basename(file)})`);
    }
  }
}

if (missingAssets.length > 0) {
  console.error('Missing referenced static assets:\n' + missingAssets.join('\n'));
  process.exit(1);
}

// 3. Verify zero React/JSX/TS files remain in root or src/
if (fs.existsSync(path.join(rootDir, 'src'))) {
  console.error('Legacy src/ directory still exists.');
  process.exit(1);
}

// 4. Run pure Node unit tests
execFileSync(process.execPath, ['--test', path.join(jsDir, 'utils.test.js')], {
  stdio: 'inherit',
});

console.log('Static site lint & asset checks passed.');

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function copyDirRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

execFileSync(process.execPath, [path.join(__dirname, 'build-inline-data.mjs')], {
  cwd: rootDir,
  stdio: 'inherit',
});

const viteCli = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
execFileSync(process.execPath, [viteCli, 'build'], {
  cwd: rootDir,
  stdio: 'inherit',
});

for (const dirName of ['data', 'assets', 'content']) {
  copyDirRecursive(path.join(rootDir, dirName), path.join(distDir, dirName));
}

console.log('Offline dist bundle ready at dist/index.html');

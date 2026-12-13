import { execFileSync } from 'node:child_process';

const stagedFiles = execFileSync('git', [
  'diff', '--cached', '--name-only', '--diff-filter=ACMRT', '-z', '--',
  '*.js', '*.jsx', '*.ts', '*.tsx', '*.mjs', '*.cjs',
], { encoding: 'utf8' }).split('\0').filter(Boolean);

if (stagedFiles.length === 0) process.exit(0);

let eslintPath;
try {
  eslintPath = import.meta.resolve('eslint');
} catch (error) {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  console.error('pre-commit: Run npm ci to install ESLint.');
  process.exit(1);
}

const { ESLint } = await import(eslintPath);
const eslint = new ESLint();
const results = [];

for (const filePath of stagedFiles) {
  if (await eslint.isPathIgnored(filePath)) continue;

  // The working copy can differ from the version staged for commit.
  const source = execFileSync('git', ['show', `:0:${filePath}`], {
    encoding: 'utf8',
    maxBuffer: Infinity,
  });
  results.push(...await eslint.lintText(source, { filePath }));
}

const formatter = await eslint.loadFormatter('stylish');
process.stdout.write(await formatter.format(results));
if (results.some(({ errorCount }) => errorCount > 0)) process.exitCode = 1;

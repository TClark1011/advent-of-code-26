import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeInput } from '../src/lib/input.ts';
import type { DaySolution } from '../src/lib/types.ts';
import { dayDir, parseDay } from './paths.ts';

const day = parseDay(process.argv[2]);
const dir = dayDir(day);
const inputPath = join(dir, 'input.txt');

if (!existsSync(dir)) {
  console.error(`Day ${day} does not exist. Run: npm run new -- ${day}`);
  process.exit(1);
}

const input = normalizeInput(await readFile(inputPath, 'utf8'));
if (input === '') {
  console.error(`${relative(process.cwd(), inputPath)} is empty. Paste your puzzle input into it.`);
  process.exit(1);
}

const solution = (await import(pathToFileURL(join(dir, 'index.ts')).href)) as DaySolution;

for (const part of ['part1', 'part2'] as const) {
  const start = performance.now();
  const answer = solution[part](input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`Day ${day} ${part}: ${String(answer)}  (${ms} ms)`);
}

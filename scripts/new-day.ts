import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { dayDir, parseDay } from './paths.ts';

const day = parseDay(process.argv[2]);
const dir = dayDir(day);

if (existsSync(dir)) {
  console.error(`${relative(process.cwd(), dir)} already exists. Aborting.`);
  process.exit(1);
}

const files: Record<string, string> = {
  'index.ts': `import { lines } from '../../lib/input.ts';
import type { Answer } from '../../lib/types.ts';

export function part1(input: string): Answer {
  const rows = lines(input);
  return rows.length;
}

export function part2(input: string): Answer {
  const rows = lines(input);
  return rows.length;
}
`,
  'samples.ts': `import type { Sample } from '../../lib/types.ts';

// Paste sample input and expected answers from the puzzle description.
// Add more entries if part 2 uses a different sample.
export const samples: Sample[] = [
  {
    input: \`
\`,
  },
];
`,
  'index.test.ts': `import { testSamples } from '../../lib/testing.ts';
import * as solution from './index.ts';
import { samples } from './samples.ts';

testSamples(solution, samples);
`,
  'input.txt': '',
};

await mkdir(dir, { recursive: true });
await Promise.all(
  Object.entries(files).map(([name, content]) => writeFile(join(dir, name), content)),
);

const rel = relative(process.cwd(), dir);
console.log(`Created ${rel}
  1. Paste sample input and answers into ${rel}/samples.ts
  2. Paste your puzzle input into ${rel}/input.txt
  3. npm test -- day${String(day).padStart(2, '0')}
  4. npm run solve -- ${day}`);

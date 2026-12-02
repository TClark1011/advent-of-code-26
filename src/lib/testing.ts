import { describe, expect, it } from 'vitest';
import { normalizeInput } from './input.ts';
import type { DaySolution, Sample } from './types.ts';

/** Registers one test per sample answer provided in `samples`. */
export function testSamples(solution: DaySolution, samples: readonly Sample[]): void {
  for (const part of ['part1', 'part2'] as const) {
    describe(part, () => {
      const withAnswers = samples.filter((sample) => sample[part] !== undefined);

      if (withAnswers.length === 0) {
        it.todo('add a sample answer in samples.ts');
        return;
      }

      withAnswers.forEach((sample, index) => {
        it(sample.name ?? `sample ${index + 1}`, () => {
          expect(solution[part](normalizeInput(sample.input))).toBe(sample[part]);
        });
      });
    });
  }
}

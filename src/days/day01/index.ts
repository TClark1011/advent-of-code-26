import { lines } from '../../lib/input.ts';
import type { Answer } from '../../lib/types.ts';

type State = [id: number, count: number];

export function part1(input: string): Answer {
  const values = input
    .split('\n')
    .filter(Boolean)
    .map((s) => s.trim())
    .map((s) => Number(s));
  const valueCounts = new Map<number, number>();

  let a: State = [-1, -1];
  let b: State = [-1, -1];
  let c: State = [-1, -1];

  values.forEach((val) => {
    const currentCount = valueCounts.get(val) ?? 0;
    const newCount = currentCount + 1;
    valueCounts.set(val, newCount);

    for (const state of [c, b, a]) {
      if (newCount > state[1]) {
        state[0] = val;
        state[1] = newCount;
        break;
      }
    }
  });

  return a[0] * b[0] * c[0];
}

export function part2(input: string): Answer {
  const values = input
    .split('\n')
    .filter(Boolean)
    .map((s) => s.trim())
    .map((s) => Number(s));
  const valueCounts = new Map<number, number>();

  values.forEach((val) => {
    const currentCount = valueCounts.get(val) ?? 0;
    valueCounts.set(val, currentCount + 1);
  });

  const valueCountTuples = [...valueCounts.entries()];
  valueCountTuples.sort((a, b) => a[1] - b[1]);

  const idA = valueCountTuples[0]![0];
  const idB = valueCountTuples[1]![0];
  const idC = valueCountTuples[2]![0];
  return idA * idB * idC;
}

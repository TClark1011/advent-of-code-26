export type Answer = string | number | bigint;

export type Solver = (input: string) => Answer;

export interface DaySolution {
  part1: Solver;
  part2: Solver;
}

/**
 * A sample from the puzzle description. Omit `part1` / `part2` when the
 * sample does not apply to that part (or the answer is not known yet).
 */
export interface Sample {
  name?: string;
  input: string;
  part1?: Answer;
  part2?: Answer;
}

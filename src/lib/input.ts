/**
 * Strips one leading newline (from template literals) and trailing whitespace.
 * Leading spaces on the first line are kept, as some puzzles depend on them.
 */
export function normalizeInput(raw: string): string {
  return raw.replace(/\r\n/g, '\n').replace(/^\n/, '').trimEnd();
}

export function lines(input: string): string[] {
  return input.split('\n');
}

/** Splits on blank lines. */
export function blocks(input: string): string[] {
  return input.split(/\n\s*\n/);
}

export function grid(input: string): string[][] {
  return lines(input).map((line) => [...line]);
}

/** Extracts all integers (including negatives) from a string. */
export function ints(text: string): number[] {
  return (text.match(/-?\d+/g) ?? []).map(Number);
}

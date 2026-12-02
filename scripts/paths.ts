import { join } from 'node:path';

export const DAYS_DIR = join(import.meta.dirname, '..', 'src', 'days');

/** Parses a day from the CLI, defaulting to today's date during December. */
export function parseDay(arg: string | undefined): number {
  if (arg === undefined) {
    const now = new Date();
    if (now.getMonth() === 11 && now.getDate() <= 25) return now.getDate();
    throw new Error('No day given and it is not Advent. Usage: npm run <script> -- <day>');
  }

  const day = Number(arg);
  if (!Number.isInteger(day) || day < 1 || day > 25) {
    throw new Error(`Invalid day "${arg}". Expected an integer from 1 to 25.`);
  }
  return day;
}

export function dayDir(day: number): string {
  return join(DAYS_DIR, `day${String(day).padStart(2, '0')}`);
}

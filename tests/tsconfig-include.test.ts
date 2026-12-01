import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('tsconfig include', () => {
  it('includes src, tests, and scripts', () => {
    const tsconfig = JSON.parse(readFileSync('tsconfig.json', 'utf8')) as { include: string[] };
    expect(tsconfig.include).toEqual(expect.arrayContaining(['src', 'tests', 'scripts']));
  });
});
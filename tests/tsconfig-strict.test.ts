import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('tsconfig.json', () => {
  it('keeps strict type checking enabled', () => {
    const tsconfig = JSON.parse(readFileSync('tsconfig.json', 'utf8')) as {
      compilerOptions?: { strict?: boolean };
    };
    expect(tsconfig.compilerOptions?.strict).toBe(true);
  });
});
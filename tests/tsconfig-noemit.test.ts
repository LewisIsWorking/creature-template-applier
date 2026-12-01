import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('tsconfig noEmit', () => {
  it('sets noEmit true so typecheck does not write output', () => {
    const tsconfig = JSON.parse(readFileSync('tsconfig.json', 'utf8')) as {
      compilerOptions?: { noEmit?: boolean };
    };
    expect(tsconfig.compilerOptions?.noEmit).toBe(true);
  });
});
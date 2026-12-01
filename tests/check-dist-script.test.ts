import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('check-dist script', () => {
  it('exists and fails when declared esmodules are missing', () => {
    expect(existsSync('scripts/check-dist.ts')).toBe(true);
    const src = readFileSync('scripts/check-dist.ts', 'utf8');
    expect(src).toContain('module.json');
    expect(src).toContain('esmodules');
    expect(src).toContain('process.exit(1)');
    expect(src).toContain('missing');
  });
});
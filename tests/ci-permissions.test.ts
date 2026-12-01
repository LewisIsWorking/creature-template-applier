import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('CI workflow permissions', () => {
  it('declares least-privilege contents read permission', () => {
    const ci = readFileSync('.github/workflows/ci.yml', 'utf8');
    expect(ci).toMatch(/^permissions:\s*\n\s+contents:\s*read/m);
  });
});
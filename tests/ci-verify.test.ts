import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('CI workflow', () => {
  it('runs npm run verify', () => {
    const ci = readFileSync('.github/workflows/ci.yml', 'utf8');
    expect(ci).toContain('npm run verify');
  });
});
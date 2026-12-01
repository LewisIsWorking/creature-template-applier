import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('.gitignore', () => {
  it('ignores node_modules and dist', () => {
    const gi = readFileSync('.gitignore', 'utf8');
    expect(gi).toMatch(/^\/?node_modules\/?$/m);
    expect(gi).toMatch(/^\/?dist\/?$/m);
  });
});
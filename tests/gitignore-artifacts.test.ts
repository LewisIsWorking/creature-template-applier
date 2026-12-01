import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('.gitignore generated artifacts', () => {
  it('ignores coverage, module.zip, and logs', () => {
    const gi = readFileSync('.gitignore', 'utf8');
    expect(gi).toMatch(/^\/?coverage\/?$/m);
    expect(gi).toMatch(/^\/?module\.zip$/m);
    expect(gi).toMatch(/^\*\.log$/m);
  });
});
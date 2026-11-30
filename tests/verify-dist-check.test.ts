import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { scripts: Record<string, string> };

describe('verify script', () => {
  it('includes the dist integrity check', () => {
    expect(pkg.scripts['verify']).toContain('node scripts/check-dist.ts');
  });
});
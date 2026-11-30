import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
  scripts: Record<string, string>;
};

describe('package scripts', () => {
  it('exposes the documented lint/check scripts', () => {
    expect(pkg.scripts['lint:prose']).toBe('node scripts/check-em-dashes.ts');
    expect(pkg.scripts['check:upstream']).toBe('node scripts/check-upstream.ts');
    expect(pkg.scripts['check:live']).toBe('node scripts/live-check.ts');
  });
});
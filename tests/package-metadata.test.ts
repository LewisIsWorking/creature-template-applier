import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('package.json package metadata', () => {
  it('declares private module with MIT license', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
      private?: boolean;
      type?: string;
      license?: string;
    };
    expect(pkg.private).toBe(true);
    expect(pkg.type).toBe('module');
    expect(pkg.license).toBe('MIT');
  });
});
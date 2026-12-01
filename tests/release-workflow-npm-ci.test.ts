import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('release workflow npm ci', () => {
  it('runs npm ci before build and packaging steps', () => {
    const wf = readFileSync('.github/workflows/release.yml', 'utf8');
    const ci = wf.indexOf('npm ci');
    const build = wf.indexOf('npm run build');
    const stamp = wf.indexOf('node scripts/stamp-manifest.ts');
    expect(ci).toBeGreaterThan(-1);
    expect(build).toBeGreaterThan(ci);
    expect(stamp).toBeGreaterThan(ci);
  });
});
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const mod = JSON.parse(readFileSync('module.json', 'utf8')) as { version: string };
const release = readFileSync('.github/workflows/release.yml', 'utf8');

describe('release manifest versioning', () => {
  it('keeps module.json version as the 0.0.0 placeholder stamped at release', () => {
    expect(mod.version).toBe('0.0.0');
  });

  it('stamps module.json before packaging in the release workflow', () => {
    expect(release).toContain('node scripts/stamp-manifest.ts');
    const stamp = release.indexOf('node scripts/stamp-manifest.ts');
    const zip = release.indexOf('zip -r module.zip');
    expect(stamp).toBeGreaterThanOrEqual(0);
    expect(zip).toBeGreaterThan(stamp);
  });
});
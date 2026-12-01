import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('package listing doc', () => {
  it('exists and records the foundryvtt.com package listing', () => {
    expect(existsSync('docs/PACKAGE-LISTING.md')).toBe(true);
    const text = readFileSync('docs/PACKAGE-LISTING.md', 'utf8');
    expect(text.toLowerCase()).toContain('foundryvtt.com');
    expect(text).toContain('FOUNDRY_RELEASE_TOKEN');
  });
});
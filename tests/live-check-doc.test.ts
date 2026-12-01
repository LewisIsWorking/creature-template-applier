import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('live-check doc', () => {
  it('exists and mentions scripts/live-check.ts', () => {
    expect(existsSync('docs/LIVE-CHECK.md')).toBe(true);
    const text = readFileSync('docs/LIVE-CHECK.md', 'utf8');
    expect(text).toContain('scripts/live-check.ts');
  });
});
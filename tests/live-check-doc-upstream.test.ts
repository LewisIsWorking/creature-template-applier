import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('live-check doc baseline home', () => {
  it('mentions docs/upstream.json so the baseline record has a documented home', () => {
    const text = readFileSync('docs/LIVE-CHECK.md', 'utf8');
    expect(text).toContain('docs/upstream.json');
  });
});
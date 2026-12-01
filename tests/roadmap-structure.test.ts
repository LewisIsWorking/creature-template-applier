import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('ROADMAP structure', () => {
  it('keeps an Owner line and a Tracker section', () => {
    const text = readFileSync('docs/ROADMAP.md', 'utf8');
    expect(text).toMatch(/^Owner:\s/m);
    expect(text).toMatch(/^## Tracker/m);
  });
});
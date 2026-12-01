import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('CHANGELOG.md', () => {
  it('exists and starts with a heading', () => {
    expect(existsSync('CHANGELOG.md')).toBe(true);
    const text = readFileSync('CHANGELOG.md', 'utf8');
    expect(text.startsWith('# ')).toBe(true);
  });
});
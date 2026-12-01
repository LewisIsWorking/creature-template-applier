import { readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('license file', () => {
  it('exists and is non-empty', () => {
    const stat = statSync('LICENSE');
    expect(stat.isFile()).toBe(true);
    const text = readFileSync('LICENSE', 'utf8').trim();
    expect(text.length).toBeGreaterThan(0);
  });
});
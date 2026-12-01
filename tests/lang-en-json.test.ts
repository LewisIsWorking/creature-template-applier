import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('lang/en.json', () => {
  it('parses and every value is a non-empty string', () => {
    const raw = readFileSync('lang/en.json', 'utf8');
    const data = JSON.parse(raw) as unknown;
    expect(data).not.toBeNull();
    expect(typeof data).toBe('object');
    expect(Array.isArray(data)).toBe(false);
    const entries = Object.entries(data as Record<string, unknown>);
    for (const [key, value] of entries) {
      expect(typeof value, `${key} should be a string`).toBe('string');
      expect((value as string).trim().length, `${key} should be non-empty`).toBeGreaterThan(0);
    }
  });
});
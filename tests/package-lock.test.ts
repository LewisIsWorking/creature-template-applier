import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('package-lock.json', () => {
  it('exists and records the package name', () => {
    expect(existsSync('package-lock.json')).toBe(true);
    const lock = JSON.parse(readFileSync('package-lock.json', 'utf8')) as { name?: string };
    expect(lock.name).toBe('creature-template-applier');
  });
});
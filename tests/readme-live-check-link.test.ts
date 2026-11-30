import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('README live-check entry point', () => {
  it('points at scripts/live-check.ts', () => {
    expect(readFileSync('README.md', 'utf8')).toContain('scripts/live-check.ts');
  });
});
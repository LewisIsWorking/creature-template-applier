import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('vite sourcemap', () => {
  it('enables sourcemap for readable stack traces', () => {
    const vite = readFileSync('vite.config.ts', 'utf8');
    expect(vite).toContain('sourcemap: true');
  });
});
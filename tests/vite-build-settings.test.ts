import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('vite build settings', () => {
  it('keeps build readable and targets es2022', () => {
    const vite = readFileSync('vite.config.ts', 'utf8');
    expect(vite).toContain('minify: false');
    expect(vite).toContain("target: 'es2022'");
  });
});
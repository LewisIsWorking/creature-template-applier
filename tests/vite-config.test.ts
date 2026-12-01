import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('vite config', () => {
  it('builds src/main.ts to dist/creature-template-applier.js', () => {
    const vite = readFileSync('vite.config.ts', 'utf8');
    expect(vite).toContain("entry: 'src/main.ts'");
    expect(vite).toContain("outDir: 'dist'");
    expect(vite).toContain('creature-template-applier.js');
  });
});
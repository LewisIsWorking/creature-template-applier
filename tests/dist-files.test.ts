import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const mod = JSON.parse(readFileSync('module.json', 'utf8')) as { esmodules: string[] };

describe('dist files declared by module.json', () => {
  it('declares at least one esmodule in dist/', () => {
    expect(mod.esmodules.length).toBeGreaterThan(0);
    for (const file of mod.esmodules) {
      expect(file.startsWith('dist/')).toBe(true);
    }
  });

  it('declared esmodules exist in dist when dist is present', () => {
    if (!existsSync('dist')) return;
    for (const file of mod.esmodules) {
      expect(existsSync(file), `${file} missing from dist`).toBe(true);
    }
  });
});

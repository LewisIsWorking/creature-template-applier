import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const mod = JSON.parse(readFileSync('module.json', 'utf8')) as {
  manifest: string;
  download: string;
};

describe('module release asset names', () => {
  it('uses the /releases/latest/download/ asset names the release workflow uploads', () => {
    expect(mod.manifest).toMatch(/\/releases\/latest\/download\/module\.json$/);
    expect(mod.download).toMatch(/\/releases\/latest\/download\/module\.zip$/);
  });
});
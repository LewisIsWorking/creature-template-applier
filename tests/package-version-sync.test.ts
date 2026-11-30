import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
  version: string;
  prepack: string;
};

const mod = JSON.parse(readFileSync('module.json', 'utf8')) as {
  id: string;
  version: string;
};

describe('package/module version sync', () => {
  it('prepack version matches module.json version', () => {
    expect(pkg.version).toBe(mod.version);
  });
});
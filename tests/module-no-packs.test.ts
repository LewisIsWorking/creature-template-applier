import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('module manifest packs', () => {
  it('has no packs field', () => {
    const mod = JSON.parse(readFileSync('module.json', 'utf8')) as Record<string, unknown>;
    expect(mod).not.toHaveProperty('packs');
  });
});
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('module.json legacy fields', () => {
  it('has no legacy scripts field', () => {
    const mod = JSON.parse(readFileSync('module.json', 'utf8')) as Record<string, unknown>;
    expect(mod).not.toHaveProperty('scripts');
  });
});
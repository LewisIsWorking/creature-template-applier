import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('package repository metadata', () => {
  it('declares git repository pointing at the CTA repo', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
      repository?: { type?: string; url?: string };
    };
    expect(pkg.repository?.type).toBe('git');
    expect(pkg.repository?.url).toContain('LewisIsWorking/creature-template-applier');
  });
});
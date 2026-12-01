import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('upstream-watch workflow permissions', () => {
  it('declares contents read and issues write', () => {
    const wf = readFileSync('.github/workflows/upstream-watch.yml', 'utf8');
    expect(wf).toMatch(/^permissions:\s*\n\s+contents:\s*read\s*\n\s+issues:\s*write/m);
  });
});
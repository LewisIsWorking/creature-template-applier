import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('release workflow safety', () => {
  it('declares workflow_dispatch, safe concurrency, and read permissions', () => {
    const wf = readFileSync('.github/workflows/release.yml', 'utf8');
    expect(wf).toMatch(/workflow_dispatch/);
    expect(wf).toMatch(/cancel-in-progress:\s*false/);
    expect(wf).toMatch(/^permissions:\s*\n\s+contents:\s*read/m);
  });
});
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('upstream-watch workflow triggers', () => {
  it('declares schedule and workflow_dispatch triggers', () => {
    const wf = readFileSync('.github/workflows/upstream-watch.yml', 'utf8');
    expect(wf).toMatch(/^\s+schedule:/m);
    expect(wf).toMatch(/^\s+workflow_dispatch:/m);
  });
});
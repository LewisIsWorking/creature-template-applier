import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('CI workflow triggers', () => {
  it('triggers on pull_request and pushes to main', () => {
    const wf = readFileSync('.github/workflows/ci.yml', 'utf8');
    expect(wf).toMatch(/^\s+pull_request:/m);
    expect(wf).toMatch(/^\s+push:\s*\n\s+branches:\s*\[main\]/m);
  });
});
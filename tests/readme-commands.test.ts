import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('README commands', () => {
  it('documents check:live and check:upstream', () => {
    const readme = readFileSync('README.md', 'utf8');
    expect(readme).toContain('`npm run check:live`');
    expect(readme).toContain('`npm run check:upstream`');
  });
});
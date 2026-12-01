import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('README licence section', () => {
  it('contains a Licence section and names MIT', () => {
    const readme = readFileSync('README.md', 'utf8');
    expect(readme).toMatch(/^## Licence/m);
    expect(readme).toContain('MIT');
  });
});
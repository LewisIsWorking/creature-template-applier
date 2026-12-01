import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('README development section', () => {
  it('has a Development section that mentions npm run verify', () => {
    const readme = readFileSync('README.md', 'utf8');
    expect(readme).toMatch(/^## Development/m);
    expect(readme).toContain('npm run verify');
  });
});
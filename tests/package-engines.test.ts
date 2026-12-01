import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('package engines', () => {
  it('requires Node 22 or newer', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { engines: { node: string } };
    expect(pkg.engines.node).toBe('>=22');
  });
});
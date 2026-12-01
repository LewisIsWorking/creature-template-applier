import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('changeset scripts', () => {
  it('exposes changeset scripts for release versioning', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { scripts: Record<string, string> };
    expect(pkg.scripts['changeset']).toBe('changeset');
    expect(pkg.scripts['changeset:version']).toBe('changeset version');
    expect(pkg.scripts['changeset:tag']).toBe('changeset tag');
  });
});
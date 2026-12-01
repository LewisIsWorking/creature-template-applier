import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('em-dash guard wiring', () => {
  it('scripts/check-em-dashes.ts exists and lint:prose runs it', () => {
    expect(existsSync('scripts/check-em-dashes.ts')).toBe(true);
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { scripts: Record<string, string> };
    expect(pkg.scripts['lint:prose']).toContain('scripts/check-em-dashes.ts');
  });
});
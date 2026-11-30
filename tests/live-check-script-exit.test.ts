import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('live-check script exits through summarizeLiveCheck', () => {
  it('imports summarizeLiveCheck and sets process.exitCode', () => {
    const source = readFileSync('scripts/live-check.ts', 'utf8');
    expect(source).toMatch(/import\s*\{[^}]*\bsummarizeLiveCheck\b[^}]*\}\s*from\s*['"]\.\.\/src\/live-check-result\.ts['"]/);
    expect(source).toMatch(/summarizeLiveCheck\(/);
    expect(source).toMatch(/process\.exitCode\s*=\s*summary\.exitCode/);
  });
});
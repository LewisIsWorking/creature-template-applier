import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('test hygiene', () => {
  it('no test file commits .only or .skip on describe/it/test', () => {
    const files = readdirSync('tests').filter((f) => f.endsWith('.test.ts'));
    const bad = /\.(only|skip)\(/;
    const offenders: string[] = [];
    for (const file of files) {
      const text = readFileSync(`tests/${file}`, 'utf8');
      for (const [i, line] of text.split(/\r?\n/).entries()) {
        if (bad.test(line) && /\b(describe|it|test)\.(only|skip)\(/.test(line)) {
          offenders.push(`${file}:${i + 1}: ${line.trim()}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
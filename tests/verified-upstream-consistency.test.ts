import { readFileSync } from 'node:fs';
import { compare } from '../src/upstream.ts';
import { describe, expect, it } from 'vitest';

/**
 * The module advertises the Foundry build it was verified against in module.json, and the live check
 * records the stack it ran against in docs/upstream.json. The verified build must not fall behind the
 * last green live check (the daily bump may move it ahead before the next live check runs).
 */

const moduleManifest = JSON.parse(readFileSync('module.json', 'utf8')) as {
  compatibility?: { verified?: string };
};

const baseline = JSON.parse(readFileSync('docs/upstream.json', 'utf8')) as {
  foundry?: string;
};

describe('module.json verified against the live-check baseline', () => {
  it('keeps the advertised verified build at or ahead of the live-check baseline', () => {
    expect(compare(moduleManifest.compatibility?.verified ?? '0', baseline.foundry ?? '0')).toBeGreaterThanOrEqual(0);
  });
});

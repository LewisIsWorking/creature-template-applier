import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * The module advertises the Foundry build it was verified against in module.json, and the live check
 * records the stack it ran against in docs/upstream.json. The two have to name the same build, or the
 * module can advertise a Foundry it never had a green live check for.
 */

const moduleManifest = JSON.parse(readFileSync('module.json', 'utf8')) as {
  compatibility?: { verified?: string };
};

const baseline = JSON.parse(readFileSync('docs/upstream.json', 'utf8')) as {
  foundry?: string;
};

describe('module.json verified against the live-check baseline', () => {
  it('keeps the advertised verified build equal to the live-check baseline', () => {
    expect(moduleManifest.compatibility?.verified).toBe(baseline.foundry);
  });
});

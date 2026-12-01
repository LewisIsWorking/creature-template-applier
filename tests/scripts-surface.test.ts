import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
  scripts: Record<string, string>;
};
const workflowFiles = readdirSync('.github/workflows')
  .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'))
  .map((f) => readFileSync(`.github/workflows/${f}`, 'utf8'));
const workflowText = workflowFiles.join('\n');
const scriptValues = Object.values(pkg.scripts);

describe('scripts directory surface', () => {
  it('every scripts/*.ts file is referenced by package.json or a workflow', () => {
    const files = readdirSync('scripts').filter((f) => f.endsWith('.ts')).sort();
    for (const file of files) {
      const ref = `scripts/${file}`;
      const inPkg = scriptValues.some((s) => s.includes(ref));
      const inWorkflow = workflowText.includes(ref);
      expect(inPkg || inWorkflow, `${ref} should be referenced in package.json scripts or .github/workflows`).toBe(true);
    }
  });

  it('every scripts/*.ts referenced by package.json scripts exists', () => {
    const refs = scriptValues.flatMap((s) => s.match(/scripts\/[\w.-]+\.ts/g) ?? []);
    for (const ref of refs) {
      expect(readdirSync('scripts').includes(ref.replace('scripts/', '')), `${ref} should exist`).toBe(true);
    }
  });
});
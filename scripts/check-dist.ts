import { existsSync, readFileSync } from 'node:fs';

const mod = JSON.parse(readFileSync('module.json', 'utf8')) as { esmodules?: unknown };
const esmodules = Array.isArray(mod.esmodules) ? mod.esmodules : [];
const missing = esmodules.filter((f) => typeof f !== 'string' || !existsSync(f));
if (esmodules.length === 0 || missing.length > 0) {
  console.error(`module.json esmodules missing from dist: ${missing.join(', ') || '(none declared)'}`);
  process.exit(1);
}
console.log(`dist files present: ${esmodules.join(', ')}`);

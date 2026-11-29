import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  name: string;
  repository?: { url?: string };
};
const mod = JSON.parse(readFileSync("module.json", "utf8")) as {
  id: string;
  esmodules: string[];
  compatibility: { minimum: string; verified: string; maximum: string };
  relationships?: { systems?: Array<{ id: string; type: string }> };
  url: string;
  manifest: string;
  download: string;
  readme: string;
  bugs: string;
};

describe("package/module metadata consistency", () => {
  it("shares the module id with package name", () => {
    expect(mod.id).toBe(pkg.name);
  });

  it("declares built entrypoints", () => {
    expect(mod.esmodules).toEqual(["dist/creature-template-applier.js"]);
  });

  it("declares compatibility fields", () => {
    expect(mod.compatibility.minimum).toMatch(/^\d+$/);
    expect(mod.compatibility.verified).toMatch(/^\d+/);
    expect(mod.compatibility.maximum).toMatch(/^\d+$/);
  });

  it("declares supported systems", () => {
    expect(mod.relationships?.systems?.map((s) => s.id).sort()).toEqual(["pf2e", "sf2e"]);
  });

  it("points package and module at the same repository", () => {
    const repo = "https://github.com/LewisIsWorking/creature-template-applier";
    expect(pkg.repository?.url).toContain(repo);
    expect(mod.url).toBe(repo);
    expect(mod.manifest).toBe(`${repo}/releases/latest/download/module.json`);
    expect(mod.download).toBe(`${repo}/releases/latest/download/module.zip`);
    expect(mod.readme).toBe(`${repo}/blob/main/README.md`);
    expect(mod.bugs).toBe(`${repo}/issues`);
  });
});

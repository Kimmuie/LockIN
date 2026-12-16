import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { INDICATORS } from "@/features/indicators/definitions";
import type { SkinManifest } from "./types";

// Reads manifests straight from disk (the Vite glob registry only exists inside Vite).
const root = join(process.cwd(), "src", "skins");
const manifests: { dir: string; m: SkinManifest }[] = readdirSync(root).flatMap((ind) =>
  readdirSync(join(root, ind)).map((skin) => {
    const dir = join(root, ind, skin);
    return { dir, m: JSON.parse(readFileSync(join(dir, "skin.json"), "utf8")) as SkinManifest };
  }),
);

describe("skin manifests", () => {
  it("have unique ids", () => expect(new Set(manifests.map((x) => x.m.id)).size).toBe(manifests.length));
  it("reference existing files", () => {
    for (const { dir, m } of manifests) for (const f of [m.preview, ...Object.values(m.assets)]) expect(existsSync(join(dir, f)), `${m.id}/${f}`).toBe(true);
  });
  it("target known indicators; the 3 playable ones have >= 2 skins and a free default", () => {
    const ids = new Set(INDICATORS.map((d) => d.id));
    for (const { m } of manifests) expect(ids.has(m.indicatorId)).toBe(true);
    for (const d of INDICATORS.filter((i) => i.implemented)) {
      const own = manifests.filter((x) => x.m.indicatorId === d.id);
      expect(own.length).toBeGreaterThanOrEqual(2);
      expect(own.some((x) => x.m.defaultUnlocked && x.m.price === 0)).toBe(true);
    }
  });
});

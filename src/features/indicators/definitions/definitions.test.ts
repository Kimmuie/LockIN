import { describe, expect, it } from "vitest";
import { INDICATORS } from ".";

describe("indicator definitions", () => {
  it("has unique ids", () => expect(new Set(INDICATORS.map((d) => d.id)).size).toBe(INDICATORS.length));
  it("every playable indicator has presets covering all of its settings", () => {
    for (const d of INDICATORS.filter((i) => i.implemented)) {
      for (const diff of ["easy", "medium", "hard"] as const) {
        for (const s of d.settings) {
          const v = d.presets[diff][s.key];
          expect(v, `${d.id}.${diff}.${s.key}`).toBeDefined();
          expect(v!).toBeGreaterThanOrEqual(s.min);
          expect(v!).toBeLessThanOrEqual(s.max);
        }
      }
    }
  });
});

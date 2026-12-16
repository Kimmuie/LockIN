import { describe, expect, it } from "vitest";
import { popCircle } from "@/features/indicators/definitions/popCircle";
import { formatSetting, stepSetting } from "./configLogic";

const [spawn, , minSize, maxSize] = popCircle.settings;

describe("stepSetting", () => {
  it("steps within bounds", () => {
    expect(stepSetting({ spawnChance: 50 }, spawn!, 1).spawnChance).toBe(55);
    expect(stepSetting({ spawnChance: 10 }, spawn!, -1).spawnChance).toBe(10);
    expect(stepSetting({ spawnChance: 100 }, spawn!, 1).spawnChance).toBe(100);
  });
  it("keeps min circle size <= max circle size", () => {
    const out = stepSetting({ minCircleSize: 60, maxCircleSize: 60 }, minSize!, 1);
    expect(out.maxCircleSize).toBe(65);
    const out2 = stepSetting({ minCircleSize: 60, maxCircleSize: 60 }, maxSize!, -1);
    expect(out2.minCircleSize).toBe(55);
  });
  it("formats with unit", () => expect(formatSetting(spawn!, 50)).toBe("50%"));
});

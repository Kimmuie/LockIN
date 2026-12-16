import type { IndicatorDefinition } from "./types";

/** Catalog-only entries from the design. Not playable in v1; they exist so the UI matches the mockups. */
const later = (
  id: IndicatorDefinition["id"],
  name: string,
  price: number,
  description: string,
): IndicatorDefinition => ({
  id,
  name,
  category: "passive",
  description,
  price,
  implemented: false,
  difficultyCaption: "",
  settings: [],
  presets: { easy: {}, medium: {}, hard: {} },
});

export const focusGarden = later("focus-garden", "Focus Garden", 250, "Parametric fractal flora blooms incrementally alongside non-interrupted workflow intervals.");
export const virtualPet = later("virtual-pet", "Virtual Pet", 800, "Low-overhead synthetic entity anchored along taskbar margins reflecting real-time focus states.");
export const focusFlame = later("focus-flame", "Focus Flame", 750, "Intensity increases dynamically through unbroken sessions. Automatically dims during distractions.");

import type { IndicatorDefinition } from "./types";

export const staminaBar: IndicatorDefinition = {
  id: "stamina-bar",
  name: "Stamina Bar",
  category: "passive",
  description: "Minimalist continuous linear bar mapping session duration against cognitive depletion thresholds.",
  price: 0,
  implemented: true,
  difficultyCaption: "Depletion Pressure",
  settings: [
    { key: "depletionSpeed", label: "Depletion Speed", min: 1, max: 10, step: 1, unit: "x" },
    { key: "inactivityThreshold", label: "Inactivity Threshold", min: 1, max: 30, step: 1, unit: "sec" },
    { key: "recoverySpeed", label: "Recovery Speed", min: 1, max: 10, step: 1, unit: "x" },
  ],
  presets: {
    easy: { depletionSpeed: 2, inactivityThreshold: 10, recoverySpeed: 6 },
    medium: { depletionSpeed: 4, inactivityThreshold: 6, recoverySpeed: 4 },
    hard: { depletionSpeed: 7, inactivityThreshold: 3, recoverySpeed: 2 },
  },
};

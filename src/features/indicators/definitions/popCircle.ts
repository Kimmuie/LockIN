import type { IndicatorDefinition } from "./types";

export const popCircle: IndicatorDefinition = {
  id: "pop-circle",
  name: "Pop Circle",
  category: "reaction",
  description: "Radial velocity wave responds to micro-pauses in cursor inertia. Optimal for competitive flick timing.",
  price: 0,
  implemented: true,
  difficultyCaption: "Session Spawn Interval",
  settings: [
    { key: "spawnChance", label: "Spawn Chance", min: 10, max: 100, step: 5, unit: "%" },
    { key: "circleLifetime", label: "Circle Lifetime", min: 1, max: 15, step: 1, unit: "sec" },
    { key: "minCircleSize", label: "Minimum Circle Size", min: 20, max: 80, step: 5, unit: "px" },
    { key: "maxCircleSize", label: "Maximum Circle Size", min: 30, max: 120, step: 5, unit: "px" },
  ],
  presets: {
    easy: { spawnChance: 30, circleLifetime: 8, minCircleSize: 40, maxCircleSize: 80 },
    medium: { spawnChance: 50, circleLifetime: 5, minCircleSize: 30, maxCircleSize: 60 },
    hard: { spawnChance: 80, circleLifetime: 3, minCircleSize: 20, maxCircleSize: 40 },
  },
};

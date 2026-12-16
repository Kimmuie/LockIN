import { create } from "zustand";
import { INDICATORS, defaultSettings, type SettingValues } from "@/features/indicators/definitions";
import type { Difficulty, IndicatorId } from "@/types";

export interface IndicatorConfig {
  difficulty: Difficulty;
  values: SettingValues;
}

interface ConfigState {
  configs: Record<IndicatorId, IndicatorConfig>;
  save: (id: IndicatorId, config: IndicatorConfig) => void;
  reset: (id: IndicatorId) => void;
}

export const defaultConfig = (id: IndicatorId): IndicatorConfig => {
  const def = INDICATORS.find((d) => d.id === id);
  return { difficulty: "medium", values: def ? defaultSettings(def) : {} };
};

const initial = Object.fromEntries(INDICATORS.map((d) => [d.id, defaultConfig(d.id)])) as Record<IndicatorId, IndicatorConfig>;

/** ⚠ Phase 5: persisted through Rust -> SQLite (`indicator_configs` table). */
export const useConfigStore = create<ConfigState>((set) => ({
  configs: initial,
  save: (id, config) => set((s) => ({ configs: { ...s.configs, [id]: config } })),
  reset: (id) => set((s) => ({ configs: { ...s.configs, [id]: defaultConfig(id) } })),
}));

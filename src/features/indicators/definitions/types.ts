import type { Difficulty, IndicatorCategory, IndicatorId } from "@/types";

export interface SettingDef {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}

/**
 * Everything the UI needs to know about an indicator. Gameplay itself lives in Rust (Phase 3/4);
 * this is the *metadata + settings schema* that drives the Indicators page and the generic
 * Configure screen. Adding an indicator = add one definition file + register it in ./index.ts.
 */
export interface IndicatorDefinition {
  id: IndicatorId;
  name: string;
  category: IndicatorCategory;
  description: string;
  /** Focus Token price. 0 = owned from the start. */
  price: number;
  /** false = shown in the catalog but not playable yet. */
  implemented: boolean;
  /** Small caption shown opposite the "Difficulty" heading. */
  difficultyCaption: string;
  settings: SettingDef[];
  presets: Record<Difficulty, Record<string, number>>;
}

export type SettingValues = Record<string, number>;

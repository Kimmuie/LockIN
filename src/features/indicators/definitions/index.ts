import type { IndicatorId } from "@/types";
import { cursorFollower } from "./cursorFollower";
import { focusFlame, focusGarden, virtualPet } from "./comingLater";
import { popCircle } from "./popCircle";
import { staminaBar } from "./staminaBar";
import type { IndicatorDefinition, SettingValues } from "./types";

/** Display order matches the Indicators screen. Register new indicators here. */
export const INDICATORS: readonly IndicatorDefinition[] = [popCircle, staminaBar, cursorFollower, focusGarden, virtualPet, focusFlame];

const byId = new Map<IndicatorId, IndicatorDefinition>(INDICATORS.map((d) => [d.id, d]));

export function getIndicator(id: IndicatorId): IndicatorDefinition {
  const def = byId.get(id);
  if (!def) throw new Error(`Unknown indicator: ${id}`);
  return def;
}

export const defaultSettings = (def: IndicatorDefinition): SettingValues => ({ ...def.presets.medium });

export type { IndicatorDefinition, SettingDef, SettingValues } from "./types";

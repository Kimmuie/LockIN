import type { SettingDef, SettingValues } from "@/features/indicators/definitions";

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Step a setting up or down, staying inside its bounds. Also keeps min/max circle size consistent. */
export function stepSetting(values: SettingValues, def: SettingDef, dir: 1 | -1): SettingValues {
  const current = values[def.key] ?? def.min;
  const next = clamp(current + dir * def.step, def.min, def.max);
  const out: SettingValues = { ...values, [def.key]: next };
  if (def.key === "minCircleSize" && (out.maxCircleSize ?? Infinity) < next) out.maxCircleSize = next;
  if (def.key === "maxCircleSize" && (out.minCircleSize ?? 0) > next) out.minCircleSize = next;
  return out;
}

export const formatSetting = (def: SettingDef, value: number | undefined) => `${value ?? def.min}${def.unit}`;

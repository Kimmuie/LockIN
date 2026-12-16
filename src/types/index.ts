export type IndicatorId =
  | "pop-circle"
  | "stamina-bar"
  | "cursor-follower"
  | "focus-garden"
  | "virtual-pet"
  | "focus-flame";

export type IndicatorCategory = "passive" | "cursor" | "reaction";
export type Difficulty = "easy" | "medium" | "hard";
export type Page = "home" | "indicators" | "shop" | "stats" | "configure";

export const CATEGORY_LABEL: Record<IndicatorCategory, string> = {
  passive: "Passive",
  cursor: "Cursor-based",
  reaction: "Reaction-based",
};

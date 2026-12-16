import type { IndicatorId } from "@/types";

/** Shape of every `src/skins/<indicator>/<skin>/skin.json`. Paths are relative to the skin folder. */
export interface SkinManifest {
  id: string;
  indicatorId: IndicatorId;
  name: string;
  description: string;
  price: number;
  defaultUnlocked: boolean;
  shopOrder: number;
  preview: string;
  assets: Record<string, string>;
}

/** A manifest whose relative paths were resolved to real, bundler-served URLs. */
export interface Skin extends Omit<SkinManifest, "preview" | "assets"> {
  preview: string;
  assets: Record<string, string>;
}

import type { IndicatorId } from "@/types";
import type { Skin, SkinManifest } from "./types";

/**
 * Central skin registry. Skins are discovered automatically from `src/skins/<indicator>/<skin>/skin.json`
 * — no TypeScript change is needed to add one. Gameplay code never sees file paths, only `Skin` objects.
 */
const manifests = import.meta.glob<SkinManifest>("../../skins/*/*/skin.json", { eager: true, import: "default" });
const assetUrls = import.meta.glob<string>("../../skins/**/*.{svg,png,webp}", { eager: true, import: "default", query: "?url" });

export function buildSkins(
  manifestMap: Record<string, SkinManifest>,
  urlMap: Record<string, string>,
): Skin[] {
  return Object.entries(manifestMap).map(([manifestPath, m]) => {
    const dir = manifestPath.slice(0, manifestPath.lastIndexOf("/"));
    const resolve = (file: string): string => {
      const url = urlMap[`${dir}/${file}`];
      if (!url) throw new Error(`Skin "${m.id}": missing asset ${file}`);
      return url;
    };
    return {
      ...m,
      preview: resolve(m.preview),
      assets: Object.fromEntries(Object.entries(m.assets).map(([k, f]) => [k, resolve(f)])),
    };
  });
}

export const SKINS: readonly Skin[] = buildSkins(manifests, assetUrls).sort((a, b) => a.shopOrder - b.shopOrder || a.name.localeCompare(b.name));

const byId = new Map(SKINS.map((s) => [s.id, s]));

export const getSkin = (id: string): Skin | undefined => byId.get(id);
export const skinsFor = (indicatorId: IndicatorId): Skin[] => SKINS.filter((s) => s.indicatorId === indicatorId);
export const defaultSkinFor = (indicatorId: IndicatorId): Skin | undefined => skinsFor(indicatorId).find((s) => s.defaultUnlocked);

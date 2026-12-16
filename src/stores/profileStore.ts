import { create } from "zustand";
import { INDICATORS, getIndicator } from "@/features/indicators/definitions";
import { SKINS } from "@/features/skins/registry";
import type { IndicatorId } from "@/types";

/**
 * UI-phase profile state (balance, ownership, equipped items).
 * ⚠ In Phase 5 every action below becomes a thin call to a Rust/SQLite command; the Rust side will own
 * validation (enough tokens? already owned?). The store then only mirrors what Rust returns.
 */
export interface ProfileState {
  balance: number;
  ownedIndicators: IndicatorId[];
  ownedSkins: string[];
  equippedIndicator: IndicatorId;
  equippedSkins: Partial<Record<IndicatorId, string>>;
  buyIndicator: (id: IndicatorId) => boolean;
  equipIndicator: (id: IndicatorId) => void;
  buySkin: (skinId: string) => boolean;
  equipSkin: (skinId: string) => void;
}

const defaultSkinIds = SKINS.filter((s) => s.defaultUnlocked).map((s) => s.id);

export const initialProfile = () => ({
  balance: 1420,
  ownedIndicators: INDICATORS.filter((d) => d.price === 0).map((d) => d.id),
  // Demo seed that mirrors the mockups: a few extra purchases already made.
  ownedSkins: [...defaultSkinIds, "tactical-cross", "solar-flare", "amber-flame", "cyber-bonsai"],
  equippedIndicator: "pop-circle" as IndicatorId,
  equippedSkins: Object.fromEntries(
    SKINS.filter((s) => s.defaultUnlocked || s.id === "amber-flame").map((s) => [s.indicatorId, s.id]),
  ) as Partial<Record<IndicatorId, string>>,
});

export const useProfileStore = create<ProfileState>((set, get) => ({
  ...initialProfile(),

  buyIndicator: (id) => {
    const { balance, ownedIndicators } = get();
    const price = getIndicator(id).price;
    if (ownedIndicators.includes(id) || balance < price) return false;
    set({ balance: balance - price, ownedIndicators: [...ownedIndicators, id] });
    return true;
  },

  equipIndicator: (id) => {
    if (get().ownedIndicators.includes(id)) set({ equippedIndicator: id });
  },

  buySkin: (skinId) => {
    const skin = SKINS.find((s) => s.id === skinId);
    const { balance, ownedSkins } = get();
    if (!skin || ownedSkins.includes(skinId) || balance < skin.price) return false;
    set({ balance: balance - skin.price, ownedSkins: [...ownedSkins, skinId] });
    return true;
  },

  equipSkin: (skinId) => {
    const skin = SKINS.find((s) => s.id === skinId);
    if (!skin || !get().ownedSkins.includes(skinId)) return;
    set((s) => ({ equippedSkins: { ...s.equippedSkins, [skin.indicatorId]: skinId } }));
  },
}));

import { create } from "zustand";
import type { IndicatorId, Page } from "@/types";

interface NavState {
  page: Page;
  configureId: IndicatorId;
  go: (page: Page) => void;
  configure: (id: IndicatorId) => void;
}

export const useNavStore = create<NavState>((set) => ({
  page: "home",
  configureId: "pop-circle",
  go: (page) => set({ page }),
  configure: (configureId) => set({ page: "configure", configureId }),
}));

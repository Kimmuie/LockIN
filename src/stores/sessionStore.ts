import { create } from "zustand";
import { isTauri } from "@/lib/tauri";
import { native, type SessionSnapshot, type StartRequest } from "@/lib/native";
import { useUiStore } from "./uiStore";

interface SessionState {
  snapshot: SessionSnapshot | null;
  /** Subscribes to Rust events once. Safe to call repeatedly. */
  init: () => Promise<void>;
  start: (req: StartRequest) => Promise<void>;
  togglePause: () => Promise<void>;
  stop: () => Promise<void>;
}

let initialised = false;
const fail = (e: unknown) => useUiStore.getState().showToast(typeof e === "string" ? e : "Something went wrong.");

/** Rust owns the session; this store only mirrors the snapshots it emits. */
export const useSessionStore = create<SessionState>((set, get) => ({
  snapshot: null,

  init: async () => {
    if (initialised || !isTauri()) return;
    initialised = true;
    await native.onSessionState((snapshot) => set({ snapshot }));
    set({ snapshot: await native.getSession() });
  },

  start: async (req) => {
    if (!isTauri()) return useUiStore.getState().showToast("Run with `npm run tauri dev` to start a real session.");
    try { set({ snapshot: await native.startSession(req) }); } catch (e) { fail(e); }
  },

  togglePause: async () => {
    try {
      const phase = get().snapshot?.phase;
      set({ snapshot: phase === "paused" ? await native.resumeSession() : await native.pauseSession() });
    } catch (e) { fail(e); }
  },

  stop: async () => {
    try { set({ snapshot: await native.stopSession() }); } catch (e) { fail(e); }
  },
}));

export const isSessionActive = (s: SessionSnapshot | null) => s?.phase === "running" || s?.phase === "paused";
export const formatClock = (secs: number) => {
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  const mm = String(m).padStart(2, "0"), ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};

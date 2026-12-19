import { invoke } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from "@tauri-apps/api/event";

/** Typed bridge to the Rust commands/events. Keep this file the only place that knows command names. */

export type Phase = "idle" | "running" | "paused" | "completed" | "stopped";

export interface SessionSnapshot {
  phase: Phase;
  name: string;
  indicatorId: string;
  durationSecs: number;
  elapsedSecs: number;
  remainingSecs: number;
}

export interface StartRequest {
  name: string;
  indicatorId: string;
  durationSecs: number;
}

export interface OverlayInfo {
  label: string;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
  scaleFactor: number;
  primary: boolean;
}

/** Overlay-local CSS pixels. */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CursorTick {
  x: number;
  y: number;
  inside: boolean;
  idleMs: number;
}

export const native = {
  startSession: (req: StartRequest) => invoke<SessionSnapshot>("start_session", { req }),
  pauseSession: () => invoke<SessionSnapshot>("pause_session"),
  resumeSession: () => invoke<SessionSnapshot>("resume_session"),
  stopSession: () => invoke<SessionSnapshot>("stop_session"),
  getSession: () => invoke<SessionSnapshot>("get_session"),
  getOverlayInfo: (label: string) => invoke<OverlayInfo | null>("get_overlay_info", { label }),
  setHitRegions: (label: string, regions: Rect[]) => invoke<void>("set_hit_regions", { label, regions }),
  onSessionState: (cb: (s: SessionSnapshot) => void): Promise<UnlistenFn> => listen<SessionSnapshot>("session:state", (e) => cb(e.payload)),
};

export const CURSOR_EVENT = "cursor:tick";

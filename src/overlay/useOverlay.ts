import { useEffect, useRef, useState } from "react";
import { getCurrentWebviewWindow } from "@tauri-apps/api/webviewWindow";
import { CURSOR_EVENT, native, type CursorTick, type OverlayInfo, type Rect, type SessionSnapshot } from "@/lib/native";

/** Everything an indicator needs from the native layer. Phase 4 indicators build on this hook. */
export function useOverlay() {
  const label = useRef(getCurrentWebviewWindow().label).current;
  const [info, setInfo] = useState<OverlayInfo | null>(null);
  const [cursor, setCursor] = useState<CursorTick | null>(null);
  const [session, setSession] = useState<SessionSnapshot | null>(null);

  useEffect(() => {
    let alive = true;
    const unlisten: (() => void)[] = [];

    // The window can load a moment before Rust finished registering it, so retry briefly.
    (async () => {
      for (let i = 0; i < 20 && alive; i++) {
        const found = await native.getOverlayInfo(label);
        if (found) { setInfo(found); break; }
        await new Promise((r) => setTimeout(r, 100));
      }
      setSession(await native.getSession());
    })();

    void getCurrentWebviewWindow().listen<CursorTick>(CURSOR_EVENT, (e) => setCursor(e.payload)).then((u) => (alive ? unlisten.push(u) : u()));
    void native.onSessionState(setSession).then((u) => (alive ? unlisten.push(u) : u()));
    return () => { alive = false; unlisten.forEach((u) => u()); };
  }, [label]);

  /** Declare which rectangles (overlay-local CSS px) must receive clicks. Everything else stays click-through. */
  const setHitRegions = (regions: Rect[]) => void native.setHitRegions(label, regions);

  return { label, info, cursor, session, setHitRegions };
}

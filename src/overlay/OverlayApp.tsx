import { useEffect, useRef, useState } from "react";
import { formatClock } from "@/stores/sessionStore";
import { useOverlay } from "./useOverlay";

/**
 * Phase 3 overlay: proves the native layer works.
 *  - session HUD on the primary monitor
 *  - ring that follows the global cursor (dev builds only)
 *  - one clickable test button (dev builds only) to prove click-through switching
 * Phase 4 replaces the debug pieces with real indicators.
 */
export function OverlayApp() {
  const { info, cursor, session, setHitRegions } = useOverlay();
  const [clicks, setClicks] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const debug = import.meta.env.DEV;

  useEffect(() => {
    if (!debug || !info?.primary || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    setHitRegions([{ x: r.x, y: r.y, width: r.width, height: r.height }]);
    return () => setHitRegions([]);
  }, [debug, info?.primary]); // eslint-disable-line react-hooks/exhaustive-deps

  const paused = session?.phase === "paused";

  return (
    <>
      {info?.primary && session && (
        <div style={{ position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", background: "rgba(20,20,20,.82)", border: "1px solid #2a2a2a", borderRadius: 999, padding: "6px 16px", fontSize: 14, pointerEvents: "none" }}>
          <span style={{ color: "#f6e0a0", fontWeight: 600 }}>{formatClock(session.remainingSecs)}</span>
          <span style={{ color: "#8b867a", marginLeft: 10 }}>{paused ? "Paused" : session.name || "Focus"}</span>
        </div>
      )}

      {debug && cursor?.inside && (
        <div style={{ position: "fixed", left: cursor.x - 14, top: cursor.y - 14, width: 28, height: 28, borderRadius: "50%", border: "2px solid #f6e0a0", pointerEvents: "none" }} />
      )}

      {debug && info?.primary && (
        <button ref={btn} onClick={() => setClicks((c) => c + 1)}
          style={{ position: "fixed", bottom: 40, left: "50%", transform: "translateX(-50%)", background: "#f6e0a0", color: "#2b2410", border: 0, borderRadius: 6, padding: "10px 18px", fontWeight: 600, cursor: "pointer" }}>
          Overlay test — clicks: {clicks}
        </button>
      )}
    </>
  );
}

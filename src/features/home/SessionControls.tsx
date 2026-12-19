import { Pause, Play, Square } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatClock, useSessionStore } from "@/stores/sessionStore";

/** Replaces the Start button while a session is running or paused. */
export function SessionControls() {
  const snap = useSessionStore((s) => s.snapshot);
  const { togglePause, stop } = useSessionStore.getState();
  if (!snap) return null;
  const paused = snap.phase === "paused";
  return (
    <div className="mt-[26px] flex items-center gap-3">
      <div className="flex h-11 flex-1 items-center justify-between rounded bg-inset px-4">
        <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{paused ? "Paused" : "Focusing"}</span>
        <span className="font-display text-[22px] font-medium tabular-nums">{formatClock(snap.remainingSecs)}</span>
      </div>
      <Button variant="ghost" onClick={() => void togglePause()} className="h-11 px-5">
        {paused ? <Play size={15} /> : <Pause size={15} />} {paused ? "Resume" : "Pause"}
      </Button>
      <Button variant="ghost" onClick={() => void stop()} className="h-11 px-5"><Square size={14} /> Stop</Button>
    </div>
  );
}

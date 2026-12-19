import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Copy, Lock, Minus, Square, X, Zap } from "lucide-react";
import { windowAction } from "@/lib/tauri";
import { cn } from "@/lib/cn";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import type { Page } from "@/types";
import { FocusAmount } from "@/components/ui/FocusAmount";

const NAV: { page: Page; label: string }[] = [
  { page: "home", label: "Home" },
  { page: "indicators", label: "Indicator" },
  { page: "shop", label: "Shop" },
  { page: "stats", label: "Statistic" },
];

function useIsMaximized() {
  const [maximized, setMaximized] = useState(false);
  useEffect(() => {
    if (!("__TAURI_INTERNALS__" in window)) return; // plain browser (vite dev)
    const win = getCurrentWindow();
    let off: (() => void) | undefined;
    const sync = () => void win.isMaximized().then(setMaximized);
    sync();
    void win.onResized(sync).then((unlisten) => (off = unlisten));
    return () => off?.();
  }, []);
  return maximized;
}

export function TitleBar() {
  const page = useNavStore((s) => s.page);
  const go = useNavStore((s) => s.go);
  const balance = useProfileStore((s) => s.balance);
  // The Configure screen belongs to the Indicator tab.
  const activeTab: Page = page === "configure" ? "indicators" : page;
  const ctl = "grid h-full w-[56px] place-items-center text-cream/75 transition-colors hover:bg-raised/70 hover:text-cream";
  const maximized = useIsMaximized();

  return (
    <header data-tauri-drag-region className="flex h-[45px] shrink-0 items-center border-b border-line bg-chrome pl-3.5 ">
      <div data-tauri-drag-region className="flex items-center gap-2 pr-4 font-display text-[19px] font-semibold tracking-tight">
        <span className="pointer-events-none">Lock<span className="text-accent">IN</span></span>
      </div>

      <nav className="flex items-center gap-1">
        {NAV.map((n) => (
          <button
            key={n.page}
            onClick={() => go(n.page)}
            className={cn("rounded px-3.5 py-2 text-[14px] font-medium transition", activeTab === n.page ? "bg-raised/70 text-cream" : "text-cream/75 hover:text-cream")}
          >
            {n.label}
          </button>
        ))}
      </nav>

      <div data-tauri-drag-region className="flex-1 self-stretch" />

      <FocusAmount value={balance} className="rounded-full border border-line bg-bg/60 text-[15px] font-semibold px-3 py-1 mr-3" />

      <div className="flex h-full items-center">
        <button aria-label="Minimize" className={ctl} onClick={() => void windowAction("minimize")}>
          <Minus size={17} />
        </button>
        <button
          aria-label={maximized ? "Restore" : "Maximize"}
          className={ctl}
          onClick={() => void windowAction("toggleMaximize")}
        >
          {maximized ? <Copy size={13} className="-scale-x-100" /> : <Square size={13} />}
        </button>
        <button
          aria-label="Close"
          className={cn(ctl, "hover:bg-[#e81123] hover:text-white")}
          onClick={() => void windowAction("close")}
        >
          <X size={17} />
        </button>
      </div>
    </header>
  );
}

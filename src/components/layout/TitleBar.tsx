import { Lock, Minus, Square, X, Zap } from "lucide-react";
import { windowAction } from "@/lib/tauri";
import { cn } from "@/lib/cn";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import type { Page } from "@/types";

const NAV: { page: Page; label: string }[] = [
  { page: "home", label: "Home" },
  { page: "indicators", label: "Indicator" },
  { page: "shop", label: "Shop" },
  { page: "stats", label: "Statistic" },
];

export function TitleBar() {
  const page = useNavStore((s) => s.page);
  const go = useNavStore((s) => s.go);
  const balance = useProfileStore((s) => s.balance);
  // The Configure screen belongs to the Indicator tab.
  const activeTab: Page = page === "configure" ? "indicators" : page;
  const ctl = "grid h-[45px] w-[26px] place-items-center text-cream/80 hover:text-cream";

  return (
    <header data-tauri-drag-region className="flex h-[45px] shrink-0 items-center border-b border-line bg-chrome pl-3.5 pr-3">
      <div data-tauri-drag-region className="flex items-center gap-2 pr-4 font-display text-[19px] font-semibold tracking-tight">
        <Lock size={19} strokeWidth={1.6} className="pointer-events-none" />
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
      <div className="mr-4 flex items-center gap-1 rounded-full border border-line bg-bg/60 px-3 py-[5px] text-[14px]">
        <Zap size={15} className="text-accent" strokeWidth={1.8} />
        <span className="font-semibold tabular-nums">{balance.toLocaleString()}</span>
        <span className="text-cream/75">Focus</span>
      </div>
      <button aria-label="Minimize" className={ctl} onClick={() => void windowAction("minimize")}><Minus size={17} /></button>
      <button aria-label="Maximize" className={ctl} onClick={() => void windowAction("toggleMaximize")}><Square size={13} /></button>
      <button aria-label="Close" className={ctl} onClick={() => void windowAction("close")}><X size={17} /></button>
    </header>
  );
}

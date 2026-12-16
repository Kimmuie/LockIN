import { useState } from "react";
import { ArrowRight, ChevronDown, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL } from "@/types";
import { INDICATORS, getIndicator } from "@/features/indicators/definitions";
import { IndicatorArt } from "@/features/indicators/IndicatorArt";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { useUiStore } from "@/stores/uiStore";

const DURATIONS = [
  { value: "30", label: "30 min" },
  { value: "60", label: "60 min" },
  { value: "90", label: "90 min" },
  { value: "custom", label: "Custom" },
] as const;

const labelCls = "mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-cream/80";

function IndicatorSelect() {
  const [open, setOpen] = useState(false);
  const { equippedIndicator, ownedIndicators, equipIndicator } = useProfileStore();
  const current = getIndicator(equippedIndicator);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex h-12 w-full items-center gap-3 rounded bg-inset px-3 text-left">
        <span className="grid h-[30px] w-[30px] place-items-center rounded bg-raised/70"><Crosshair size={16} /></span>
        <span className="flex-1 leading-tight">
          <span className="block font-display text-[17px] font-medium">{current.name}</span>
          <span className="block text-[13px] text-muted">{CATEGORY_LABEL[current.category]}</span>
        </span>
        <ChevronDown size={16} className={cn("transition", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded border border-line bg-chrome shadow-xl">
          {INDICATORS.filter((d) => ownedIndicators.includes(d.id) && d.implemented).map((d) => (
            <li key={d.id}>
              <button onClick={() => { equipIndicator(d.id); setOpen(false); }} className={cn("flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[14px] hover:bg-raised/60", d.id === equippedIndicator && "text-accent")}>
                {d.name}<span className="text-[12px] text-muted">{CATEGORY_LABEL[d.category]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function HomePage() {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState<(typeof DURATIONS)[number]["value"]>("90");
  const [custom, setCustom] = useState(45);
  const equipped = useProfileStore((s) => s.equippedIndicator);
  const configure = useNavStore((s) => s.configure);
  const showToast = useUiStore((s) => s.showToast);

  return (
    <div className="px-[30px] pt-[26px]">
      <PageTitle>Home</PageTitle>

      <section className="mt-[22px] rounded bg-card p-[18px]">
        <div className="mb-[18px] flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-cream/90"><Crosshair size={15} /> Preview</span>
          <button onClick={() => configure(equipped)} className="flex items-center gap-1 text-[13px] font-medium hover:text-accent">
            Configure Indicator <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid h-[208px] place-items-center rounded bg-inset"><IndicatorArt id={equipped} large /></div>
      </section>

      <section className="mt-[22px] rounded bg-card p-[18px]">
        <label className={labelCls} htmlFor="session-name">Session Name</label>
        <input id="session-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Deep Work Session..." className="mb-[22px] h-8 w-full rounded border border-line/60 bg-inset px-3 text-[14px] outline-none placeholder:text-faint focus:border-accent/50" />

        <p className={labelCls}>Equipped Indicator</p>
        <div className="mb-[22px]"><IndicatorSelect /></div>

        <p className={labelCls}>Duration Selector</p>
        <Segmented options={DURATIONS} value={duration} onChange={setDuration} className="mb-0 bg-transparent p-0 [&>button]:bg-inset [&>button[aria-checked=true]]:bg-raised [&>button]:py-[6px] [&>button]:text-[15px] [&>button]:text-cream" />
        {duration === "custom" && (
          <div className="mt-2 flex items-center gap-2 text-[13px] text-muted">
            <input type="number" min={1} max={480} value={custom} onChange={(e) => setCustom(Math.max(1, Number(e.target.value) || 1))} className="h-8 w-20 rounded border border-line/60 bg-inset px-2 text-cream outline-none" /> minutes
          </div>
        )}

        <Button onClick={() => showToast("Overlay + session engine arrive in Phase 3.")} className="mt-[26px] h-11 w-full text-[16px] shadow-glow">Start Focus Session</Button>
      </section>
    </div>
  );
}

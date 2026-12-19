import { useState } from "react";
import { ArrowRight, ChevronDown, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL } from "@/types";
import { INDICATORS, getIndicator } from "@/features/indicators/definitions";
import { Select } from "@/components/ui/Select";
import { IndicatorArt } from "@/features/indicators/IndicatorArt";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { isSessionActive, useSessionStore } from "@/stores/sessionStore";
import { SessionControls } from "./SessionControls";

const DURATIONS = [
  { value: "30", label: "30 min" },
  { value: "60", label: "60 min" },
  { value: "90", label: "90 min" },
  { value: "custom", label: "Custom" },
] as const;

type Duration = (typeof DURATIONS)[number]["value"];

const labelCls = "text-[12px] font-semibold uppercase tracking-[0.08em] text-cream/80";

export function HomePage() {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState<Duration>("90");
  const [custom, setCustom] = useState("");
  const equipped = useProfileStore((s) => s.equippedIndicator);
  const configure = useNavStore((s) => s.configure);
  const snapshot = useSessionStore((s) => s.snapshot);
  const startSession = useSessionStore((s) => s.start);
  const active = isSessionActive(snapshot);
  const { equippedIndicator, ownedIndicators, equipIndicator } = useProfileStore();

  const indicatorOptions = INDICATORS
    .filter((d) => ownedIndicators.includes(d.id) && d.implemented)
    .map((d) => ({ value: d.id, label: d.name, description: CATEGORY_LABEL[d.category] }));

  const minutes =
    duration === "custom" ? Math.min(480, Math.floor(Number(custom))) : Number(duration);

  const handleStart = () => {
    if (!(minutes >= 1)) return;
    void startSession({ name: name.trim(), indicatorId: equipped, durationSecs: minutes * 60 });
  };
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 gap-5 flex flex-col">
      <PageTitle>Home</PageTitle>

      <section className="flex flex-col gap-5 rounded-md bg-card p-[18px]">
        <div className="flex items-center justify-between">
          <p className={labelCls}>Preview</p>
          <button onClick={() => configure(equipped)} className="flex items-center gap-1 text-[13px] font-medium hover:text-accent">
            Configure Indicator <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid h-[208px] place-items-center rounded-md bg-inset"><IndicatorArt id={equipped} large /></div>

        <div className="flex flex-col gap-1">
          <label className={labelCls} htmlFor="session-name">Session Name</label>
          <input id="session-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Session Name" className="h-12 w-full rounded-md border border-line/60 bg-inset px-3 text-[14px] outline-none placeholder:text-faint " />
        </div>

        <div className="flex flex-col gap-1">
          <p className={labelCls}>Equipped Indicator</p>
          <Select
            aria-label="Equipped indicator"
            options={indicatorOptions}
            value={equippedIndicator}
            onChange={equipIndicator}
          />
        </div>

        <div className="flex flex-col gap-1">
          <p className={labelCls}>Duration Selector</p>
          <Segmented
            options={DURATIONS}
            value={duration}
            onChange={setDuration}
            size="sm"
            renderOption={(o, { selected, className }) =>
              o.value === "custom" && selected ? (
                <label className={cn(className, "flex cursor-text items-center justify-center gap-1")}>
                  <input
                    autoFocus
                    type="number"
                    min={1}
                    max={480}
                    inputMode="numeric"
                    aria-label="Custom duration in minutes"
                    placeholder="Custom"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    onBlur={() => custom && setCustom(String(Math.min(480, Math.max(1, Math.floor(Number(custom))))))}
                    onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                    style={{ width: custom ? `${custom.length}ch` : "6ch" }}
                    className="bg-transparent text-center outline-none placeholder:text-muted [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  {custom && <span>min</span>}
                </label>
              ) : undefined
            }
          />
        </div>
        {active ? <SessionControls /> : (
          <Button onClick={handleStart} className="h-12 w-full text-[16px] shadow-glow rouded-md">
            Start Focus Session
          </Button>
        )}
      </section>
    </div>
  );
}

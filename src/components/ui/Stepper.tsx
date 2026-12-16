import { Play } from "lucide-react";

interface Props {
  label: string;
  display: string;
  onDec: () => void;
  onInc: () => void;
  decDisabled?: boolean;
  incDisabled?: boolean;
}

export function Stepper({ label, display, onDec, onInc, decDisabled, incDisabled }: Props) {
  const btn = "grid h-[22px] w-[22px] place-items-center rounded bg-raised text-cream transition hover:brightness-125 disabled:opacity-40";
  return (
    <div className="flex items-center justify-between px-3.5 py-[13px]">
      <span className="text-[13px] text-muted">{label}</span>
      <div className="flex items-center gap-2">
        <button aria-label={`Decrease ${label}`} className={btn} onClick={onDec} disabled={decDisabled}>
          <Play size={9} fill="currentColor" className="rotate-180" />
        </button>
        <span className="w-[62px] text-center text-[14px] font-medium tabular-nums">{display}</span>
        <button aria-label={`Increase ${label}`} className={btn} onClick={onInc} disabled={incDisabled}>
          <Play size={9} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}

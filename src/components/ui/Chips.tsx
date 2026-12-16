import { cn } from "@/lib/cn";

interface Props<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Filter chips ("All / Passive / ...") used on Indicators and Shop. */
export function Chips<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <div className="flex gap-1.5" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn("rounded px-3.5 py-1.5 text-[13px] font-medium transition", o.value === value ? "bg-raised text-cream" : "bg-card text-muted hover:text-cream")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

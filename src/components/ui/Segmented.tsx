import { cn } from "@/lib/cn";

interface Props<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
}

export function Segmented<T extends string>({ options, value, onChange, size = "md", className }: Props<T>) {
  return (
    <div className={cn("grid gap-1 rounded bg-inset p-1", className)} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }} role="radiogroup">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn("rounded font-medium transition", size === "sm" ? "py-1.5 text-[14px]" : "py-2 text-[13px]", o.value === value ? "bg-raised text-cream" : "text-muted hover:text-cream")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Option<T extends string> {
  value: T;
  label: string;
}

interface CellContext {
  selected: boolean;
  /** The exact classes a normal cell gets, so a custom cell can match. */
  className: string;
  select: () => void;
}

interface Props<T extends string> {
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
  /** Return a node to replace a cell; return undefined to keep the default button. */
  renderOption?: (option: Option<T>, ctx: CellContext) => ReactNode;
}

export function Segmented<T extends string>({ options, value, onChange, size = "md", className, renderOption }: Props<T>) {
  return (
    <div className={cn("grid gap-1 rounded bg-inset p-1", className)} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }} role="radiogroup">
      {options.map((o) => {
        const selected = o.value === value;
        const cellClass = cn(
          "rounded font-medium transition",
          size === "sm" ? "py-1.5 text-[14px]" : "py-2 text-[13px]",
          selected ? "bg-raised text-cream" : "text-muted hover:text-cream",
        );
        const select = () => onChange(o.value);
        const custom = renderOption?.(o, { selected, className: cellClass, select });
        if (custom !== undefined) return <div key={o.value} className="contents">{custom}</div>;
        return (
          <button key={o.value} role="radio" aria-checked={selected} onClick={select} className={cellClass}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
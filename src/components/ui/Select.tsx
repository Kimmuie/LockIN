import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  /** Small muted text: shown under the label on the trigger and beside it in the list. */
  description?: ReactNode;
}

interface Props<T extends string> {
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  "aria-label"?: string;
  className?: string;
}

export function Select<T extends string>({ options, value, onChange, className, ...rest }: Props<T>) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={rest["aria-label"]}
        className="flex h-12 w-full items-center gap-3 rounded-md bg-inset px-3 text-left border-2 border-line/60"
      >
        <span className="flex-1 leading-tight">
          <span className="block font-display text-[17px] font-medium">{current?.label}</span>
          {current?.description && <span className="block text-[13px] text-muted">{current.description}</span>}
        </span>
        <ChevronDown size={16} className={cn("transition", open && "rotate-180")} />
      </button>

      {open && (
        <ul id={listId} role="listbox" className="absolute z-10 w-full overflow-hidden rounded-md border border-line bg-chrome shadow-xl">
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                onClick={() => { onChange(o.value); setOpen(false); }}
                className={cn("flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[14px] hover:bg-raised/60", o.value === value && "text-accent")}
              >
                {o.label}
                {o.description && <span className="text-[12px] text-muted">{o.description}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
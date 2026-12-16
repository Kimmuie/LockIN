import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface Props {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onChange }: Props) {
  const nav = "flex items-center gap-1 rounded px-3 py-2 text-[13px] font-medium";
  return (
    <div className="flex items-center gap-1">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className={cn(nav, "text-muted disabled:opacity-60 enabled:hover:text-cream")}>
        <ChevronLeft size={13} /> Prev
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn("h-8 min-w-8 rounded px-2.5 text-[13px] font-semibold", n === page ? "bg-raised text-cream" : "text-muted hover:text-cream")}
        >
          {n}
        </button>
      ))}
      <button disabled={page >= pageCount} onClick={() => onChange(page + 1)} className={cn(nav, "text-cream disabled:text-muted disabled:opacity-60")}>
        Next <ChevronRight size={13} />
      </button>
    </div>
  );
}

import { CircleX } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  title: string;
  hint?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, hint, action }: Props) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-2 px-6 text-center">
      <CircleX size={40} strokeWidth={1.5} className="text-muted" />
      <p className="font-display text-[19px] font-medium">{title}</p>
      {hint && <p className="max-w-sm  text-[13px] text-muted">{hint}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
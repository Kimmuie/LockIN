import { Zap } from "lucide-react";

export function FocusAmount({ value, className }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-accent ${className ?? ""}`}>
      <Zap size={13} strokeWidth={1.8} />
      {value.toLocaleString()} Focus
    </span>
  );
}

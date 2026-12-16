import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "quiet";

const styles: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:brightness-105 font-semibold",
  ghost: "bg-raised/60 text-cream hover:bg-raised font-medium",
  quiet: "bg-transparent text-muted cursor-default font-medium",
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, ...rest }: Props) {
  return (
    <button
      className={cn("inline-flex items-center justify-center gap-1.5 rounded px-4 py-2 text-[13px] transition disabled:opacity-40", styles[variant], className)}
      {...rest}
    />
  );
}

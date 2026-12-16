import type { ReactNode } from "react";

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-[34px] font-semibold leading-none tracking-tight">{children}</h1>;
}

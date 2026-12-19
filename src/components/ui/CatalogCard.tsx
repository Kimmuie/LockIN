import type { ReactNode } from "react";

interface Props {
  preview: ReactNode;
  title: string;
  /** Right of the title: a price, "Owned", etc. */
  trailing?: ReactNode;
  subtitle: string;
  description: string;
  actions: ReactNode;
}

export function CatalogCard({ preview, title, trailing, subtitle, description, actions }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md bg-card">
      <div className="grid h-[156px] place-items-center bg-gradient-to-b from-[#141414] to-card">{preview}</div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[19px] font-medium">{title}</h2>
          {trailing}
        </div>
        <p className="mt-0.5 text-[13px] font-semibold text-muted">{subtitle}</p>
        <p className="mt-0.5 text-[12.5px] leading-[1.35] text-muted">{description}</p>
        <div className="mt-auto flex justify-end gap-2 pt-3">{actions}</div>
      </div>
    </article>
  );
}
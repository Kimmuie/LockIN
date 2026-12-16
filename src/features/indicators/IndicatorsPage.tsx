import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Chips } from "@/components/ui/Chips";
import { FocusAmount } from "@/components/ui/FocusAmount";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { Pagination } from "@/components/ui/Pagination";
import { CATEGORY_LABEL, type IndicatorCategory } from "@/types";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { INDICATORS, type IndicatorDefinition } from "./definitions";
import { IndicatorArt } from "./IndicatorArt";

const PAGE_SIZE = 6;
const FILTERS = [
  { value: "all", label: "All" },
  { value: "passive", label: "Passive" },
  { value: "cursor", label: "Cursor-based" },
  { value: "reaction", label: "Reaction-based" },
] as const;
type Filter = (typeof FILTERS)[number]["value"];

function IndicatorCard({ def }: { def: IndicatorDefinition }) {
  const owned = useProfileStore((s) => s.ownedIndicators.includes(def.id));
  const equipped = useProfileStore((s) => s.equippedIndicator === def.id);
  const { buyIndicator, equipIndicator } = useProfileStore.getState();
  const configure = useNavStore((s) => s.configure);

  return (
    <article className="flex flex-col overflow-hidden rounded bg-card">
      <div className="grid h-[156px] place-items-center bg-gradient-to-b from-[#141414] to-card">
        <IndicatorArt id={def.id} />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[19px] font-medium">{def.name}</h2>
          {!owned && <FocusAmount value={def.price} className="text-[15px] font-semibold" />}
        </div>
        <p className="mt-0.5 text-[13px] font-semibold text-muted">{CATEGORY_LABEL[def.category]}</p>
        <p className="mt-0.5 text-[12.5px] leading-[1.35] text-muted">{def.description}</p>
        <div className="mt-auto flex justify-end gap-2 pt-3">
          {owned && def.implemented && (
            <Button variant="ghost" onClick={() => configure(def.id)} className="px-3 py-[7px]">Configure</Button>
          )}
          {!owned ? (
            <Button onClick={() => buyIndicator(def.id)} className="px-4 py-[7px]">Buy</Button>
          ) : equipped ? (
            <Button variant="quiet" className="px-3 py-[7px] text-cream"><Check size={14} /> In Use</Button>
          ) : (
            <Button variant="ghost" onClick={() => equipIndicator(def.id)} className="px-4 py-[7px]">Equip</Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function IndicatorsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const list = useMemo(() => INDICATORS.filter((d) => filter === "all" || d.category === (filter as IndicatorCategory)), [filter]);
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const from = list.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;

  return (
    <div className="px-[21px] pb-2 pt-[26px]">
      <PageTitle>Indicators</PageTitle>
      <div className="mb-3.5 mt-[38px] flex items-center justify-between">
        <Chips options={FILTERS} value={filter} onChange={(f) => { setFilter(f); setPage(1); }} />
        <span className="text-[13px] font-medium text-muted">Showing {visible.length} items</span>
      </div>
      <div className="grid grid-cols-3 gap-[11px]">
        {visible.map((d) => <IndicatorCard key={d.id} def={d} />)}
      </div>
      <div className="mt-[18px] flex items-center justify-between border-t border-line pt-3">
        <span className="text-[13px] text-muted">{from}-{from + visible.length - (list.length ? 1 : 0)} of {list.length} catalog entries</span>
        <Pagination page={page} pageCount={pageCount} onChange={setPage} />
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chips";
import { FocusAmount } from "@/components/ui/FocusAmount";
import { PageTitle } from "@/components/ui/PageTitle";
import { Pagination } from "@/components/ui/Pagination";
import { getIndicator } from "@/features/indicators/definitions";
import { SKINS } from "@/features/skins/registry";
import type { Skin } from "@/features/skins/types";
import { useProfileStore } from "@/stores/profileStore";
import { useUiStore } from "@/stores/uiStore";

const PAGE_SIZE = 6;
const FILTERS = [
  { value: "all", label: "All" },
  { value: "passive", label: "Passive" },
  { value: "cursor", label: "Cursor-based" },
  { value: "reaction", label: "Reaction-based" },
] as const;
type Filter = (typeof FILTERS)[number]["value"];

function SkinCard({ skin }: { skin: Skin }) {
  const owned = useProfileStore((s) => s.ownedSkins.includes(skin.id));
  const inUse = useProfileStore((s) => s.equippedSkins[skin.indicatorId] === skin.id);
  const { buySkin, equipSkin } = useProfileStore.getState();
  const showToast = useUiStore((s) => s.showToast);

  const buy = () => { if (!buySkin(skin.id)) showToast("Not enough Focus tokens."); };

  return (
    <article className="flex flex-col overflow-hidden rounded bg-card">
      <div className="grid h-[156px] place-items-center bg-gradient-to-b from-[#141414] to-card">
        <img src={skin.preview} alt={`${skin.name} preview`} className="h-[100px] w-[180px] rounded-sm object-cover" draggable={false} />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[19px] font-medium">{skin.name}</h2>
          {owned ? <span className="text-[14px] font-medium text-muted">Owned</span> : <FocusAmount value={skin.price} className="text-[15px] font-semibold" />}
        </div>
        <p className="mt-0.5 text-[13px] font-semibold text-muted">{getIndicator(skin.indicatorId).name}</p>
        <p className="mt-0.5 text-[12.5px] leading-[1.35] text-muted">{skin.description}</p>
        <div className="mt-auto flex justify-end pt-3">
          {!owned ? <Button onClick={buy} className="px-4 py-[7px]">Buy</Button>
            : inUse ? <Button variant="quiet" className="px-3 py-[7px] text-cream"><Check size={14} /> In Use</Button>
            : <Button variant="ghost" onClick={() => equipSkin(skin.id)} className="px-4 py-[7px]">Equip</Button>}
        </div>
      </div>
    </article>
  );
}

export function ShopPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const list = useMemo(() => SKINS.filter((s) => filter === "all" || getIndicator(s.indicatorId).category === filter), [filter]);
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const from = list.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;

  return (
    <div className="px-[21px] pb-2 pt-[26px]">
      <PageTitle>Indicator Skin Shop</PageTitle>
      <div className="mb-3.5 mt-[38px] flex items-center justify-between">
        <Chips options={FILTERS} value={filter} onChange={(f) => { setFilter(f); setPage(1); }} />
        <span className="text-[13px] font-medium text-muted">Showing {visible.length} items</span>
      </div>
      <div className="grid grid-cols-3 gap-[11px]">{visible.map((s) => <SkinCard key={s.id} skin={s} />)}</div>
      <div className="mt-[18px] flex items-center justify-between border-t border-line pt-3">
        <span className="text-[13px] text-muted">{from}-{from + visible.length - (list.length ? 1 : 0)} of {list.length} catalog entries</span>
        <Pagination page={page} pageCount={pageCount} onChange={setPage} />
      </div>
    </div>
  );
}

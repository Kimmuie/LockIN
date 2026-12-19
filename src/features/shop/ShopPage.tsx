import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FocusAmount } from "@/components/ui/FocusAmount";
import { CatalogCard } from "@/components/ui/CatalogCard";
import { CatalogPage } from "@/components/ui/CatalogPage";
import { INDICATORS, getIndicator } from "@/features/indicators/definitions";
import { SKINS } from "@/features/skins/registry";
import type { Skin } from "@/features/skins/types";
import { useProfileStore } from "@/stores/profileStore";
import { useUiStore } from "@/stores/uiStore";

const FILTER_OPTIONS = [
  { value: "all", label: "All indicators" },
  ...INDICATORS.filter((d) => d.implemented).map((d) => ({ value: d.id as string, label: d.name })),
];

function SkinCard({ skin }: { skin: Skin }) {
  const owned = useProfileStore((s) => s.ownedSkins.includes(skin.id));
  const inUse = useProfileStore((s) => s.equippedSkins[skin.indicatorId] === skin.id);
  const { buySkin, equipSkin } = useProfileStore.getState();
  const showToast = useUiStore((s) => s.showToast);
  const buy = () => { if (!buySkin(skin.id)) showToast("Not enough Focus tokens."); };

  return (
    <CatalogCard
      preview={<img src={skin.preview} alt={`${skin.name} preview`} className="h-[100px] w-[180px] rounded-sm object-cover" draggable={false} />}
      title={skin.name}
      trailing={owned ? <span className="text-[14px] font-medium text-muted">Owned</span> : <FocusAmount value={skin.price} className="text-[15px] font-semibold" />}
      subtitle={getIndicator(skin.indicatorId).name}
      description={skin.description}
      actions={
        !owned ? <Button onClick={buy} className="px-4 py-[7px]">Buy</Button>
        : inUse ? <Button variant="quiet" className="px-3 py-[7px] text-cream"><Check size={14} /> In Use</Button>
        : <Button variant="ghost" onClick={() => equipSkin(skin.id)} className="px-4 py-[7px]">Equip</Button>
      }
    />
  );
}

export function ShopPage() {
  return (
    <CatalogPage<Skin, string>
      title="Indicator Skin Shop"
      items={SKINS}
      getKey={(s) => s.id}
      searchText={(s) => `${s.name} ${s.description} ${getIndicator(s.indicatorId).name}`}
      searchPlaceholder="Search skins"
      filterLabel="Filter by indicator"
      filterOptions={FILTER_OPTIONS}
      allValue="all"
      matchesFilter={(s, id) => s.indicatorId === id}
      renderItem={(s) => <SkinCard skin={s} />}
    />
  );
}
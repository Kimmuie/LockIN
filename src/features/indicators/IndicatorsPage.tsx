import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FocusAmount } from "@/components/ui/FocusAmount";
import { CatalogCard } from "@/components/ui/CatalogCard";
import { CatalogPage } from "@/components/ui/CatalogPage";
import { CATEGORY_LABEL, type IndicatorCategory } from "@/types";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { INDICATORS, type IndicatorDefinition } from "./definitions";
import { IndicatorArt } from "./IndicatorArt";

type Filter = "all" | IndicatorCategory;

const FILTER_OPTIONS = [
  { value: "all", label: "All types" },
  ...(Object.keys(CATEGORY_LABEL) as IndicatorCategory[]).map((c) => ({ value: c, label: CATEGORY_LABEL[c] })),
] as const;

function IndicatorCard({ def }: { def: IndicatorDefinition }) {
  const owned = useProfileStore((s) => s.ownedIndicators.includes(def.id));
  const equipped = useProfileStore((s) => s.equippedIndicator === def.id);
  const { buyIndicator, equipIndicator } = useProfileStore.getState();
  const configure = useNavStore((s) => s.configure);

  return (
    <CatalogCard
      preview={<IndicatorArt id={def.id} />}
      title={def.name}
      trailing={!owned && <FocusAmount value={def.price} className="text-[15px] font-semibold" />}
      subtitle={CATEGORY_LABEL[def.category]}
      description={def.description}
      actions={
        <>
          {owned && def.implemented && <Button variant="ghost" onClick={() => configure(def.id)} className="px-3 py-[7px]">Configure</Button>}
          {!owned ? (
            <Button onClick={() => buyIndicator(def.id)} className="px-4 py-[7px]">Buy</Button>
          ) : equipped ? (
            <Button variant="quiet" className="px-3 py-[7px] text-cream"><Check size={14} /> In Use</Button>
          ) : (
            <Button variant="ghost" onClick={() => equipIndicator(def.id)} className="px-4 py-[7px]">Equip</Button>
          )}
        </>
      }
    />
  );
}

export function IndicatorsPage() {
  return (
    <CatalogPage<IndicatorDefinition, Filter>
      title="Indicator"
      items={INDICATORS}
      getKey={(d) => d.id}
      searchText={(d) => `${d.name} ${d.description} ${CATEGORY_LABEL[d.category]}`}
      searchPlaceholder="Search indicators"
      filterLabel="Filter by type"
      filterOptions={FILTER_OPTIONS}
      allValue="all"
      matchesFilter={(d, f) => d.category === f}
      renderItem={(d) => <IndicatorCard def={d} />}
    />
  );
}
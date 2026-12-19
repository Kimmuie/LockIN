import { useMemo, useState } from "react";
import { Pagination } from "@/components/ui/Pagination";
import { Segmented } from "@/components/ui/Segmented";
import { Stepper } from "@/components/ui/Stepper";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL, type Difficulty } from "@/types";
import { getIndicator } from "@/features/indicators/definitions";
import { getSkin, skinsFor } from "@/features/skins/registry";
import { SkinStage } from "@/features/skins/SkinStage";
import { useConfigStore } from "@/stores/configStore";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { formatSetting, stepSetting } from "./configLogic";

const DIFFICULTIES = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
] as const;

const SKINS_PER_PAGE = 3;

export function ConfigurePage() {
  const id = useNavStore((s) => s.configureId);
  const def = getIndicator(id);
  const config = useConfigStore((s) => s.configs[id]); // the store is the single source of truth
  const save = useConfigStore((s) => s.save);
  const { ownedSkins, equippedSkins, equipSkin } = useProfileStore();

  const skins = useMemo(() => skinsFor(id), [id]);
  const skinId = equippedSkins[id];
  const [page, setPage] = useState(1);

  const pageCount = Math.max(1, Math.ceil(skins.length / SKINS_PER_PAGE));
  const visible = skins.slice((page - 1) * SKINS_PER_PAGE, page * SKINS_PER_PAGE);
  const unlocked = skins.filter((s) => ownedSkins.includes(s.id)).length;
  const previewSkin = skinId ? getSkin(skinId) : undefined;

  // Every change is saved immediately.
  const setDifficulty = (d: Difficulty) => save(id, { difficulty: d, values: { ...def.presets[d] } });
  const step = (key: string, dir: 1 | -1) => {
    const s = def.settings.find((x) => x.key === key)!;
    save(id, { ...config, values: stepSetting(config.values, s, dir) });
  };

  return (
    <div className="mx-auto flex max-w-full flex-col px-4 pt-6 gap-5">
      <div className="flex items-end gap-3">
        <h1 className="font-display text-[34px] font-semibold leading-none tracking-tight">Configure {def.name}</h1>
        <span className="rounded bg-raised/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-cream/90">{CATEGORY_LABEL[def.category]}</span>
      </div>

      <div className="grid grid-cols-[1.45fr_1fr] items-start gap-3">
        <section className="rounded bg-card p-3 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-[19px] font-medium">Difficulty</h2>
          </div>
          <Segmented options={DIFFICULTIES} value={config.difficulty} onChange={setDifficulty} size="sm" />
          <div className="divide-y-0 rounded bg-inset/60 py-0.5">
            {def.settings.map((s) => (
              <Stepper
                key={s.key}
                label={s.label}
                display={formatSetting(s, config.values[s.key])}
                onDec={() => step(s.key, -1)}
                onInc={() => step(s.key, 1)}
                decDisabled={(config.values[s.key] ?? s.min) <= s.min}
                incDisabled={(config.values[s.key] ?? s.min) >= s.max}
              />
            ))}
          </div>
        </section>

        <section className="rounded bg-card p-3 flex flex-col gap-3">
          <h2 className="px-0.5 pt-0.5 font-display text-[19px] font-medium">Preview</h2>
          <div className="relative grid h-[240px] place-items-center overflow-hidden rounded bg-inset">
            {previewSkin && <div className="relative z-10 grid place-items-center"><SkinStage skin={previewSkin} className={id === "pop-circle" ? "h-[52px] w-[52px] drop-shadow-[0_0_14px_rgba(246,224,160,0.45)]" : undefined} /></div>}
          </div>

          <div className="flex items-baseline justify-between px-2.5">
            <h2 className="font-display text-[19px] font-medium">Skins</h2>
            <span className="text-[12.5px] font-medium text-muted">{unlocked}/{skins.length} Unlocked</span>
          </div>
          <div className="grid grid-cols-3 gap-2 px-2.5">
            {visible.map((s) => {
              const owned = ownedSkins.includes(s.id);
              const selected = s.id === skinId;
              return (
                <button key={s.id} disabled={!owned} onClick={() => equipSkin(s.id)} aria-pressed={selected}
                  className={cn("flex flex-col items-center gap-2 rounded border px-2 pb-3 pt-2 text-center transition", selected ? "border-accent/40 bg-raised/50" : "border-transparent bg-inset/40", owned ? "hover:bg-raised/40" : "opacity-60")}>
                  <span className="grid h-[43px] w-[43px] place-items-center overflow-hidden rounded bg-chrome"><img src={s.assets.target ?? s.assets.icon ?? s.preview} alt="" className="h-8 w-8 object-contain" draggable={false} /></span>
                  <span className="text-[14px] font-medium">{s.name}</span>
                  <span className={cn("text-[11px] font-semibold uppercase tracking-[0.08em]", selected ? "text-accent" : "text-muted")}>
                    {selected ? "Equipped" : owned ? "Unlocked" : `Locked · ${s.price}`}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end pr-1"><Pagination page={page} pageCount={pageCount} onChange={setPage} /></div>
        </section>
      </div>
    </div>
  );
}
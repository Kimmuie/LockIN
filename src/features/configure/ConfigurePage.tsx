import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Pagination } from "@/components/ui/Pagination";
import { Segmented } from "@/components/ui/Segmented";
import { Stepper } from "@/components/ui/Stepper";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL, type Difficulty } from "@/types";
import { getIndicator } from "@/features/indicators/definitions";
import { getSkin, skinsFor } from "@/features/skins/registry";
import { SkinStage } from "@/features/skins/SkinStage";
import { defaultConfig, useConfigStore, type IndicatorConfig } from "@/stores/configStore";
import { useNavStore } from "@/stores/navStore";
import { useProfileStore } from "@/stores/profileStore";
import { useUiStore } from "@/stores/uiStore";
import { formatSetting, stepSetting } from "./configLogic";

const DIFFICULTIES = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
] as const;

const SKINS_PER_PAGE = 3;

export function ConfigurePage() {
  const id = useNavStore((s) => s.configureId);
  const go = useNavStore((s) => s.go);
  const def = getIndicator(id);
  const saved = useConfigStore((s) => s.configs[id]);
  const { save } = useConfigStore.getState();
  const { ownedSkins, equippedSkins, equipSkin } = useProfileStore();
  const showToast = useUiStore((s) => s.showToast);

  const skins = useMemo(() => skinsFor(id), [id]);
  const [draft, setDraft] = useState<IndicatorConfig>(saved);
  const [skinId, setSkinId] = useState<string | undefined>(equippedSkins[id]);
  const [page, setPage] = useState(1);

  const pageCount = Math.max(1, Math.ceil(skins.length / SKINS_PER_PAGE));
  const visible = skins.slice((page - 1) * SKINS_PER_PAGE, page * SKINS_PER_PAGE);
  const unlocked = skins.filter((s) => ownedSkins.includes(s.id)).length;
  const previewSkin = skinId ? getSkin(skinId) : undefined;

  const setDifficulty = (d: Difficulty) => setDraft({ difficulty: d, values: { ...def.presets[d] } });
  const handleSave = () => {
    save(id, draft);
    if (skinId) equipSkin(skinId);
    showToast("Changes saved.");
  };
  const handleReset = () => {
    setDraft(defaultConfig(id));
    const fallback = skins.find((s) => s.defaultUnlocked);
    if (fallback) setSkinId(fallback.id);
  };

  return (
    <div className="px-[34px] pt-[24px]">
      <button onClick={() => go("indicators")} className="mb-[22px] flex items-center gap-1.5 text-[14px] font-medium hover:text-accent"><ArrowLeft size={15} /> Back to Indicators</button>
      <div className="mb-[22px] flex items-center gap-3">
        <h1 className="font-display text-[34px] font-semibold leading-none tracking-tight">Configure {def.name}</h1>
        <span className="rounded bg-raised/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-cream/90">{CATEGORY_LABEL[def.category]}</span>
      </div>

      <div className="grid grid-cols-[1.45fr_1fr] items-start gap-[18px]">
        <section className="rounded bg-card p-[11px]">
          <div className="mb-[11px] flex items-baseline justify-between px-0.5 pt-0.5">
            <h2 className="font-display text-[19px] font-medium">Difficulty</h2>
            <span className="text-[12.5px] font-medium text-muted">{def.difficultyCaption}</span>
          </div>
          <Segmented options={DIFFICULTIES} value={draft.difficulty} onChange={setDifficulty} size="sm" />
          <div className="mt-[11px] divide-y-0 rounded bg-inset/60 py-0.5">
            {def.settings.map((s) => (
              <Stepper
                key={s.key}
                label={s.label}
                display={formatSetting(s, draft.values[s.key])}
                onDec={() => setDraft((d) => ({ ...d, values: stepSetting(d.values, s, -1) }))}
                onInc={() => setDraft((d) => ({ ...d, values: stepSetting(d.values, s, 1) }))}
                decDisabled={(draft.values[s.key] ?? s.min) <= s.min}
                incDisabled={(draft.values[s.key] ?? s.min) >= s.max}
              />
            ))}
          </div>
        </section>

        <section className="rounded bg-card p-[11px]">
          <h2 className="mb-[11px] px-0.5 pt-0.5 font-display text-[19px] font-medium">Preview</h2>
          <div className="relative grid h-[240px] place-items-center overflow-hidden rounded bg-inset">
            <div className="absolute inset-y-0 left-1/2 w-px bg-line/70" />
            <div className="absolute inset-x-0 top-[78%] h-px bg-line/70" />
            <div className="absolute h-[178px] w-[310px] rounded-lg border border-dashed border-line" />
            <div className="absolute h-[118px] w-[206px] rounded-lg border border-line" />
            <div className="absolute grid h-[58px] w-[104px] place-items-center rounded border border-dashed border-line" />
            {previewSkin && <div className="relative z-10 grid place-items-center"><SkinStage skin={previewSkin} className={id === "pop-circle" ? "h-[52px] w-[52px] drop-shadow-[0_0_14px_rgba(246,224,160,0.45)]" : undefined} /></div>}
          </div>

          <div className="mt-[22px] flex items-baseline justify-between px-2.5">
            <h2 className="font-display text-[19px] font-medium">Reticle Appearance</h2>
            <span className="text-[12.5px] font-medium text-muted">{unlocked}/{skins.length} Unlocked</span>
          </div>
          <div className="mt-[18px] grid grid-cols-3 gap-2 px-2.5">
            {visible.map((s) => {
              const owned = ownedSkins.includes(s.id);
              const selected = s.id === skinId;
              return (
                <button key={s.id} disabled={!owned} onClick={() => setSkinId(s.id)} aria-pressed={selected}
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
          <div className="mt-3 flex justify-end pr-1"><Pagination page={page} pageCount={pageCount} onChange={setPage} /></div>
        </section>
      </div>

      <div className="mb-2 mt-9 flex justify-end gap-2.5">
        <Button variant="ghost" onClick={handleReset} className="px-4 py-[11px]">Reset to Defaults</Button>
        <Button onClick={handleSave} className="px-6 py-[11px] text-[16px] shadow-glow">Save Changes</Button>
      </div>
    </div>
  );
}

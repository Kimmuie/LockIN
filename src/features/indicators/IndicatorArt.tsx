import type { IndicatorId } from "@/types";

const S = "#8a867a";
const Y = "#f6e0a0";
const CREAM = "#cfcabb";

/** Line-art illustrations used on the Indicators cards and Home preview (UI chrome, not skins). */
export function IndicatorArt({ id, large = false }: { id: IndicatorId; large?: boolean }) {
  switch (id) {
    case "pop-circle":
      return large ? (
        <svg width="156" height="156" viewBox="-78 -78 156 156" fill="none">
          <circle r="76" stroke={S} strokeOpacity=".7" strokeDasharray="2 3" />
          <circle r="56" stroke={S} strokeOpacity=".9" />
          <ellipse rx="68" ry="13" fill="#fff" fillOpacity=".08" />
          <circle r="29" stroke={S} />
          <circle r="12.5" stroke={Y} strokeWidth="2.2" />
          <circle r="3.6" fill={Y} />
          {[[0, -76, 0, -56], [0, 56, 0, 76], [-70, 0, -56, 0], [56, 0, 70, 0]].map(([a, b, c, d], i) => (
            <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={S} strokeOpacity=".9" />
          ))}
        </svg>
      ) : (
        <svg width="84" height="84" viewBox="-42 -42 84 84" fill="none">
          <circle r="40" stroke={S} strokeOpacity=".5" strokeDasharray="1.5 2.5" />
          <circle r="27" stroke={Y} strokeWidth="2.4" />
          <circle r="5" fill={Y} />
          <path d="M-36 0H36M0 -36V36" stroke={S} strokeOpacity=".5" />
        </svg>
      );
    case "stamina-bar":
      return (
        <div className="w-[336px] max-w-full">
          <div className="mb-2 flex justify-between text-[11px] uppercase tracking-wide text-cream/80"><span>Focus Depletion Rate</span><span>88%</span></div>
          <div className="h-2 rounded-sm bg-inset"><div className="h-full w-[88%] rounded-sm bg-cream/80" /></div>
          <div className="mt-2 flex gap-1.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-[3px] w-3 bg-raised" />)}</div>
        </div>
      );
    case "cursor-follower":
      return (
        <svg width="260" height="90" viewBox="0 0 260 90" fill="none">
          <path d="M10 66C50 14 120 6 196 58" stroke={S} strokeDasharray="3 4" strokeOpacity=".8" />
          <circle cx="186" cy="48" r="3" fill={S} />
          <circle cx="231" cy="28" r="5" stroke={CREAM} />
          <path d="M226 38 236 66 241 54 252 50Z" fill="#cfcabb" stroke="#1b1b1b" />
        </svg>
      );
    case "focus-garden":
      return (
        <svg width="236" height="170" viewBox="0 0 236 170" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round">
          <path d="M0 156H116" strokeOpacity=".5" transform="translate(0 0)" />
          <path d="M72 148V90M72 90q-16-6-22-20M72 90q12-6 16-20" transform="translate(-30 -10)" />
          <path d="M112 136V50M112 50q-14-4-18-20M112 50q18-8 26-18" transform="translate(-18 -6)" />
          <path d="M170 136V104q4-14 16-16" transform="translate(-30 -2)" />
        </svg>
      );
    case "virtual-pet":
      return (
        <svg width="140" height="150" viewBox="0 0 140 150" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="40" width="100" height="70" rx="8" />
          <path d="M12 30 24 44M128 30 116 44M46 72h14M80 72h14M58 90q12 8 24 0" />
          <circle cx="70" cy="136" r="1.4" fill={S} />
        </svg>
      );
    case "focus-flame":
      return (
        <svg width="140" height="150" viewBox="0 0 140 150" fill="none" stroke={S} strokeWidth="2" strokeLinejoin="round">
          <path d="M70 8C88 40 112 66 112 100a42 42 0 0 1-84 0c0-34 22-60 42-92Z" />
          <path d="M70 78c10 14 22 26 22 40a22 22 0 0 1-44 0c0-14 12-26 22-40Z" strokeOpacity=".6" />
        </svg>
      );
  }
}

import type { CSSProperties } from "react";
import type { Skin } from "./types";

interface Props {
  skin: Skin;
  /** 0–1, only used by the Stamina Bar stage. */
  progress?: number;
  className?: string;
}

/** Renders a skin from its image assets. Chooses the layering per indicator — no skin-specific code. */
export function SkinStage({ skin, progress = 0.88, className }: Props) {
  const a = skin.assets;
  switch (skin.indicatorId) {
    case "pop-circle":
      return <img src={a.target ?? skin.preview} alt="" className={className ?? "h-24 w-24"} draggable={false} />;
    case "stamina-bar": {
      const layer: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
      return (
        <div className={className ?? "relative h-6 w-[280px]"}>
          {a.background && <img src={a.background} alt="" style={layer} draggable={false} />}
          {a.fill && <img src={a.fill} alt="" style={{ ...layer, clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` }} draggable={false} />}
          {a.frame && <img src={a.frame} alt="" style={layer} draggable={false} />}
        </div>
      );
    }
    case "cursor-follower":
      return (
        <div className={className ?? "flex items-center"}>
          {a.trail && <img src={a.trail} alt="" className="h-4 w-28" draggable={false} />}
          {a.character && <img src={a.character} alt="" className="-ml-2 h-16 w-16" draggable={false} />}
        </div>
      );
    default:
      return <img src={a.icon ?? skin.preview} alt="" className={className ?? "h-24 w-24"} draggable={false} />;
  }
}

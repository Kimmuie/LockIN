// Generates ORIGINAL placeholder skin artwork (SVG) + skin.json manifests into src/skins.
// Layout:  src/skins/<indicatorId>/<skinId>/{skin.json, preview.svg, ...assets}
// To add a real skin later: drop a new folder in that layout (PNG/WebP/SVG all work). No code changes needed.
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "skins");
rmSync(root, { recursive: true, force: true });

const skins = [
  // Pop Circle ------------------------------------------------------------
  { id: "amber-halo", order: 40, ind: "pop-circle", name: "Amber Halo", price: 0, def: true, style: "halo", c: "#f6e0a0", desc: "Warm glowing reticle with a soft halo." },
  { id: "tactical-cross", order: 41, ind: "pop-circle", name: "Tactical Cross", price: 300, style: "cross", c: "#e6dfcc", desc: "Corner-bracket reticle for precise flicks." },
  { id: "solar-flare", order: 42, ind: "pop-circle", name: "Solar Flare", price: 300, style: "flare", c: "#ffb84d", desc: "Radiating rays around a bright core." },
  { id: "neon-ring", order: 43, ind: "pop-circle", name: "Neon Ring", price: 450, style: "ring", c: "#7df0d4", desc: "Double neon ring with a clean pop." },
  { id: "pulse-ripple", order: 44, ind: "pop-circle", name: "Pulse Ripple", price: 500, style: "ripple", c: "#f08fa8", desc: "Concentric ripples that fade outward." },
  // Stamina Bar -----------------------------------------------------------
  { id: "classic-bar", ind: "stamina-bar", name: "Classic Bar", price: 0, def: true, style: "classic", c: "#d9d4c4", desc: "Minimal linear bar.", order: 20 },
  { id: "neon-pulse", ind: "stamina-bar", name: "Neon Pulse", price: 350, style: "pulse", c: "#f6e0a0", desc: "High-contrast rhythmic companion layout tailored for reactive late-night target tracking sessions.", order: 1 },
  { id: "zen-chime", ind: "stamina-bar", name: "Zen Chime Pack", price: 250, style: "zen", c: "#b9d4c0", desc: "Gentle singing bowl cues and subdued brass bells for session start, halfway points, and rest rotations.", order: 4 },
  { id: "dark-slate", ind: "stamina-bar", name: "Dark Slate HUD", price: 800, style: "slate", c: "#9a9a9a", desc: "Engineered dark charcoal and deep obsidian palette designed strictly to eradicate eye fatigue across multi-monitor setups.", order: 5 },
  // Cursor Follower -------------------------------------------------------
  { id: "classic-dot", ind: "cursor-follower", name: "Classic Dot", price: 0, def: true, style: "dot", c: "#f6e0a0", desc: "A simple glowing chaser.", order: 21 },
  { id: "comet-trail", ind: "cursor-follower", name: "Comet Trail", price: 400, style: "comet", c: "#7dc8f0", desc: "Leaves a fading comet tail.", order: 22 },
  { id: "ghost-cursor", ind: "cursor-follower", name: "Ghost Cursor", price: 600, style: "ghost", c: "#cfc6f0", desc: "A tiny ghost that drifts after you.", order: 23 },
  // Focus Flame (passive, later) ------------------------------------------
  { id: "amber-flame", ind: "focus-flame", name: "Amber Flame", price: 500, style: "flame", c: "#f6a94d", desc: "Deep volcanic amber telemetry HUD featuring warm thermal gradients and soft status transitions.", order: 2 },
  { id: "ember-core", ind: "focus-flame", name: "Ember Core", price: 500, style: "flame", c: "#f2705a", desc: "A hotter ember variant.", order: 24 },
  // Focus Garden ----------------------------------------------------------
  { id: "cyber-bonsai", ind: "focus-garden", name: "Cyber Bonsai", price: 420, style: "sprout", c: "#d9d4c4", desc: "Minimalist botanical foliage HUD module that dynamically blossoms during uninterrupted deep focus intervals.", order: 3 },
  { id: "moss-sprout", ind: "focus-garden", name: "Moss Sprout", price: 300, style: "sprout", c: "#a7d48a", desc: "Soft moss-green sprouts.", order: 25 },
  // Virtual Pet -----------------------------------------------------------
  { id: "pixel-pet-shiba", ind: "virtual-pet", name: "Pixel Pet Shiba", price: 750, style: "pet", c: "#d9d4c4", desc: "Subtle desktop dock mascot that naps during deep focus and perks up when reaching task milestones.", order: 6 },
  { id: "blob-buddy", ind: "virtual-pet", name: "Blob Buddy", price: 500, style: "pet", c: "#9bd0f5", desc: "A squishy blob companion.", order: 26 },
];

const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">${body}</svg>\n`;
const line = (x1, y1, x2, y2, c, w = 3, o = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;

// 128x128 motif for each style -------------------------------------------
function motif(style, c) {
  const glow = `<defs><radialGradient id="g"><stop offset="0" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  switch (style) {
    case "halo": return glow + `<circle cx="64" cy="64" r="60" fill="url(#g)"/><circle cx="64" cy="64" r="58" stroke="${c}" stroke-opacity=".35" stroke-dasharray="3 5"/><circle cx="64" cy="64" r="34" stroke="${c}" stroke-width="5"/><circle cx="64" cy="64" r="9" fill="${c}"/>`;
    case "cross": return [[22,22,1,1],[106,22,-1,1],[22,106,1,-1],[106,106,-1,-1]].map(([x,y,sx,sy]) => `<path d="M${x} ${y + 26 * sy}V${y}H${x + 26 * sx}" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + `<circle cx="64" cy="64" r="7" fill="${c}"/><circle cx="64" cy="64" r="16" stroke="${c}" stroke-opacity=".4"/>`;
    case "flare": return glow + `<circle cx="64" cy="64" r="60" fill="url(#g)"/>` + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return line(64 + Math.cos(a) * 26, 64 + Math.sin(a) * 26, 64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52, c, 5); }).join("") + `<circle cx="64" cy="64" r="15" fill="${c}"/>`;
    case "ring": return `<circle cx="64" cy="64" r="54" stroke="${c}" stroke-width="3" opacity=".5"/><circle cx="64" cy="64" r="38" stroke="${c}" stroke-width="6"/><circle cx="64" cy="64" r="8" fill="${c}"/>`;
    case "ripple": return [56, 42, 28].map((r, i) => `<circle cx="64" cy="64" r="${r}" stroke="${c}" stroke-width="4" opacity="${0.35 + i * 0.3}"/>`).join("") + `<circle cx="64" cy="64" r="8" fill="${c}"/>`;
    case "flame": return `<path d="M64 14C84 46 98 60 98 82a34 34 0 0 1-68 0c0-16 8-26 18-38 2 10 6 14 12 18-2-16 0-32 4-48Z" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path d="M64 70c10 12 14 18 14 26a14 14 0 0 1-28 0c0-8 6-14 14-26Z" fill="${c}" opacity=".85"/>`;
    case "sprout": return line(14, 112, 114, 112, c, 3, .5) + line(64, 112, 64, 36, c, 5) + `<path d="M64 60c-18 0-26-10-28-22 16 0 26 8 28 22ZM64 50c16-2 24-12 26-24-16 2-24 10-26 24Z" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
    case "pet": return `<rect x="26" y="40" width="76" height="62" rx="12" stroke="${c}" stroke-width="5"/>${line(40, 38, 30, 22, c, 5)}${line(88, 38, 98, 22, c, 5)}${line(46, 66, 56, 66, c, 5)}${line(74, 66, 84, 66, c, 5)}<path d="M54 82q10 8 20 0" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    default: return "";
  }
}

function hit(c) {
  return svg(128, 128, Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return line(64 + Math.cos(a) * 30, 64 + Math.sin(a) * 30, 64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58, c, 4); }).join("") + `<circle cx="64" cy="64" r="22" stroke="${c}" stroke-width="3" opacity=".6"/>`);
}

function barParts(style, c) {
  const w = 320, h = 24;
  const frame = svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${style === "slate" ? 3 : 12}" stroke="${c}" stroke-opacity=".55" stroke-width="2"/>`);
  const bg = svg(w, h, `<rect width="${w}" height="${h}" rx="${style === "slate" ? 3 : 12}" fill="#161616"/>`);
  const stripes = style === "pulse" ? Array.from({ length: 32 }, (_, i) => `<rect x="${i * 10 + 6}" y="0" width="3" height="${h}" fill="#000" opacity=".28"/>`).join("") : "";
  const fill = svg(w, h, `<defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="${w}" height="${h}" rx="${style === "slate" ? 3 : 12}" fill="url(#f)"/>${stripes}`);
  return { frame, bg, fill };
}

function followerParts(style, c) {
  const body = {
    dot: `<circle cx="32" cy="32" r="12" fill="${c}"/><circle cx="32" cy="32" r="20" stroke="${c}" stroke-opacity=".4"/>`,
    comet: `<circle cx="38" cy="32" r="10" fill="${c}"/><path d="M28 32H4" stroke="${c}" stroke-width="6" stroke-linecap="round" opacity=".5"/>`,
    ghost: `<path d="M16 54V30a16 16 0 0 1 32 0v24l-8-6-8 6-8-6-8 6Z" fill="${c}" opacity=".9"/><circle cx="27" cy="30" r="3" fill="#161616"/><circle cx="38" cy="30" r="3" fill="#161616"/>`,
  }[style];
  const character = svg(64, 64, body);
  const trail = svg(128, 16, `<defs><linearGradient id="t" x1="1" x2="0"><stop offset="0" stop-color="${c}" stop-opacity=".7"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><rect y="5" width="128" height="6" rx="3" fill="url(#t)"/>`);
  return { character, trail };
}

function preview(s) {
  let inner = "";
  if (s.ind === "stamina-bar") {
    const { frame, bg, fill } = barParts(s.style, s.c);
    const strip = (x) => x.replace(/<svg[^>]*>|<\/svg>\s*/g, "");
    inner = `<g transform="translate(20 78)">${strip(bg)}<g clip-path="url(#clip)">${strip(fill)}</g>${strip(frame)}</g><defs><clipPath id="clip"><rect width="${320 * 0.7}" height="24"/></clipPath></defs>`;
    return svg(360, 180, `<rect width="360" height="180" rx="6" fill="#262626"/>${inner}`);
  }
  if (s.ind === "cursor-follower") {
    const { character, trail } = followerParts(s.style, s.c);
    const strip = (x) => x.replace(/<svg[^>]*>|<\/svg>\s*/g, "");
    inner = `<g transform="translate(70 82)">${strip(trail)}</g><g transform="translate(190 58) scale(1.2)">${strip(character)}</g>`;
    return svg(360, 180, `<rect width="360" height="180" rx="6" fill="#262626"/>${inner}`);
  }
  inner = `<g transform="translate(116 26) scale(1)">${motif(s.style, s.c)}</g>`;
  return svg(360, 180, `<rect width="360" height="180" rx="6" fill="#262626"/>${inner}`);
}

for (const s of skins) {
  const dir = join(root, s.ind, s.id);
  mkdirSync(dir, { recursive: true });
  const assets = {};
  const put = (file, data) => writeFileSync(join(dir, file), data);
  put("preview.svg", preview(s));
  if (s.ind === "pop-circle") { put("target.svg", svg(128, 128, motif(s.style, s.c))); put("hit.svg", hit(s.c)); assets.target = "target.svg"; assets.hit = "hit.svg"; }
  else if (s.ind === "stamina-bar") { const p = barParts(s.style, s.c); put("frame.svg", p.frame); put("bg.svg", p.bg); put("fill.svg", p.fill); Object.assign(assets, { frame: "frame.svg", background: "bg.svg", fill: "fill.svg" }); }
  else if (s.ind === "cursor-follower") { const p = followerParts(s.style, s.c); put("character.svg", p.character); put("trail.svg", p.trail); Object.assign(assets, { character: "character.svg", trail: "trail.svg" }); }
  else { put("icon.svg", svg(128, 128, motif(s.style, s.c))); assets.icon = "icon.svg"; }
  put("skin.json", JSON.stringify({ id: s.id, indicatorId: s.ind, name: s.name, description: s.desc, price: s.price, defaultUnlocked: !!s.def, shopOrder: s.order ?? 50, preview: "preview.svg", assets }, null, 2) + "\n");
}
console.log(`Generated ${skins.length} placeholder skins in src/skins`);

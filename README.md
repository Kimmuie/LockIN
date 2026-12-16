# LockIN — Phase 2 (UI) build

Tauri 2 + React + TypeScript + Vite + Tailwind + Zustand + Recharts + Motion.
This zip contains the **complete UI for all 5 screens**, the indicator-definition architecture and the
data-driven skin registry. Native overlay, gameplay, SQLite and rewards come in later phases.

## Run it

```powershell
npm install
npm run dev          # UI in the browser at http://localhost:1420 (fast iteration)
npm run tauri dev    # real desktop window (needs Rust + MSVC Build Tools + WebView2)
npm run test         # unit tests
npm run build        # typecheck + production bundle
npm run tauri build  # Windows installer (NSIS)
```

## Structure

```
src/
  components/ui, layout     shared primitives, title bar, shell
  features/
    home, indicators, configure, shop, stats   one folder per screen
    indicators/definitions    one file per indicator: metadata + settings schema + Easy/Medium/Hard presets
    skins/                    registry (auto-discovers src/skins/**/skin.json), SkinStage renderer
  stores/                     zustand: nav, profile (balance/ownership), config, ui
  skins/<indicator>/<skin>/   skin.json + image assets (placeholder SVGs; PNG/WebP work too)
src-tauri/                    Rust shell (frameless window, custom title bar permissions)
scripts/generate-placeholder-skins.mjs   regenerates placeholder art
```

## Add a skin (no code changes)
Create `src/skins/<indicatorId>/<skinId>/` with a `skin.json` and your images, e.g. Pop Circle needs `target` + `hit`,
Stamina Bar `frame` + `background` + `fill`, Cursor Follower `character` + `trail`.

## Add an indicator
1. Add `src/features/indicators/definitions/<name>.ts` (see `popCircle.ts`) and register it in `definitions/index.ts`.
2. Add its id to `IndicatorId` in `src/types/index.ts`.
3. Add skins for it. The Indicators, Configure and Shop screens pick it up automatically.

## Known placeholders (replaced in later phases)
- Balance, purchases, configs and statistics are in-memory / mock (`stores/*`, `features/stats/mockStats.ts`). Phase 5 moves them to SQLite behind Rust commands.
- "Start Focus Session" shows a notice only; the overlay + session engine land in Phase 3/4.
- Focus Garden, Virtual Pet and Focus Flame appear in the catalog (as in your mockups) but are not playable in v1.

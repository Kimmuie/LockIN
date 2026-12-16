/**
 * Thin wrapper around Tauri window APIs so the UI also runs in a plain browser
 * (`npm run dev`) for fast design iteration.
 */
export const isTauri = (): boolean => typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

export type WindowAction = "minimize" | "toggleMaximize" | "close";

export async function windowAction(action: WindowAction): Promise<void> {
  if (!isTauri()) return;
  const { getCurrentWindow } = await import("@tauri-apps/api/window");
  const win = getCurrentWindow();
  if (action === "minimize") await win.minimize();
  else if (action === "toggleMaximize") await win.toggleMaximize();
  else await win.close();
}

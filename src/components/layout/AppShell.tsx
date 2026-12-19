import type { ReactNode } from "react";
import { useUiStore } from "@/stores/uiStore";
import { TitleBar } from "./TitleBar";

export function AppShell({ children }: { children: ReactNode }) {
  const toast = useUiStore((s) => s.toast);
  return (
    <div className="flex h-full flex-col">
      <TitleBar />
      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <div className="flex-1">{children}</div>
        <footer className="shrink-0 py-5 text-center text-[12px] tracking-wide text-faint">
          LockIN all right all reserve - LockIN v1.0
        </footer>
      </main>
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded border border-line bg-chrome px-4 py-2.5 text-[13px] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

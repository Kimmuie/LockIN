import { AppShell } from "@/components/layout/AppShell";
import { ConfigurePage } from "@/features/configure/ConfigurePage";
import { HomePage } from "@/features/home/HomePage";
import { IndicatorsPage } from "@/features/indicators/IndicatorsPage";
import { ShopPage } from "@/features/shop/ShopPage";
import { StatsPage } from "@/features/stats/StatsPage";
import { useEffect } from "react";
import { useNavStore } from "@/stores/navStore";
import { useSessionStore } from "@/stores/sessionStore";

export function App() {
  const page = useNavStore((s) => s.page);
  useEffect(() => { void useSessionStore.getState().init(); }, []);
  return (
    <AppShell>
      {page === "home" && <HomePage />}
      {page === "indicators" && <IndicatorsPage />}
      {page === "configure" && <ConfigurePage />}
      {page === "shop" && <ShopPage />}
      {page === "stats" && <StatsPage />}
    </AppShell>
  );
}

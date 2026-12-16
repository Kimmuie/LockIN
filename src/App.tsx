import { AppShell } from "@/components/layout/AppShell";
import { ConfigurePage } from "@/features/configure/ConfigurePage";
import { HomePage } from "@/features/home/HomePage";
import { IndicatorsPage } from "@/features/indicators/IndicatorsPage";
import { ShopPage } from "@/features/shop/ShopPage";
import { StatsPage } from "@/features/stats/StatsPage";
import { useNavStore } from "@/stores/navStore";

export function App() {
  const page = useNavStore((s) => s.page);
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

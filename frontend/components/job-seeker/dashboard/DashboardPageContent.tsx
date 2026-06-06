import { DashboardChartsSection } from "./DashboardChartsSection";
import {
  DashboardActivitySection,
  DashboardProfileStrength,
  DashboardTopMatches,
} from "./DashboardInsights";
import {
  DashboardAiSuiteCard,
  DashboardProfileStatsCard,
  DashboardQuickActions,
} from "./DashboardBottomCards";
import { DashboardKpiCards, DashboardWelcomeBanner } from "./DashboardWelcomeBanner";

export function DashboardPageContent() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:gap-6">
      <DashboardWelcomeBanner />
      <DashboardKpiCards />
      <DashboardChartsSection />

      <div className="grid gap-4 xl:grid-cols-3">
        <DashboardActivitySection />
        <DashboardTopMatches />
        <DashboardProfileStrength />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <DashboardAiSuiteCard />
        <DashboardProfileStatsCard />
        <DashboardQuickActions />
      </div>
    </div>
  );
}

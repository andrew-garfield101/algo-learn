import StatsOverview from "@/components/dashboard/StatsOverview";
import StudyPlan from "@/components/dashboard/StudyPlan";
import { LayoutDashboard } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-muted text-brand">
          <LayoutDashboard className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Track your progress and keep learning
          </p>
        </div>
      </div>

      <div className="space-y-8">
        <StatsOverview
          totalSolved={3}
          totalAttempts={12}
          easySolved={2}
          mediumSolved={1}
          hardSolved={0}
        />
        <StudyPlan />
      </div>
    </div>
  );
}

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Target, BarChart3, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsOverviewProps {
  totalSolved: number;
  totalAttempts: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

export default function StatsOverview({
  totalSolved,
  totalAttempts,
  easySolved,
  mediumSolved,
  hardSolved,
}: StatsOverviewProps) {
  const successRate =
    totalAttempts > 0 ? Math.round((totalSolved / totalAttempts) * 100) : 0;

  const stats = [
    {
      label: "Problems Solved",
      value: totalSolved,
      icon: Trophy,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-t-amber-400",
    },
    {
      label: "Total Attempts",
      value: totalAttempts,
      icon: Target,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-t-blue-400",
    },
    {
      label: "Success Rate",
      value: `${successRate}%`,
      icon: Flame,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-t-orange-400",
    },
    {
      label: "By Difficulty",
      value: null,
      icon: BarChart3,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-t-purple-400",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Card
          key={stat.label}
          className={cn(
            "border-t-4 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lifted animate-fade-in",
            stat.border
          )}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  stat.bg,
                  stat.color
                )}
              >
                <stat.icon className="h-4 w-4" />
              </div>
            </div>

            {stat.value !== null ? (
              <p className="mt-3 text-3xl font-bold tracking-tight text-card-foreground">
                {stat.value}
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                <DifficultyBar label="Easy" solved={easySolved} total={5} color="bg-emerald-500" />
                <DifficultyBar label="Med" solved={mediumSolved} total={4} color="bg-amber-500" />
                <DifficultyBar label="Hard" solved={hardSolved} total={3} color="bg-red-500" />
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DifficultyBar({
  label,
  solved,
  total,
  color,
}: {
  label: string;
  solved: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? (solved / total) * 100 : 0;
  return (
    <div className="flex items-center gap-2">
      <span className="w-8 text-[10px] font-medium text-muted-foreground">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
        <div
          className={cn("h-full rounded-full transition-all duration-700 ease-out", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-6 text-right text-[10px] font-semibold text-foreground">
        {solved}/{total}
      </span>
    </div>
  );
}

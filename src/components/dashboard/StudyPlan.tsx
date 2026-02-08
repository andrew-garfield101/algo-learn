"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Hash,
  Pointer,
  SlidersHorizontal,
  Search,
  Link2,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const topicIcons: Record<string, typeof Hash> = {
  "Arrays & Hashing": Hash,
  "Two Pointers": Pointer,
  "Sliding Window": SlidersHorizontal,
  "Binary Search": Search,
  "Linked Lists": Link2,
};

export default function StudyPlan() {
  const plan = [
    { topic: "Arrays & Hashing", completed: 2, total: 5 },
    { topic: "Two Pointers", completed: 0, total: 4 },
    { topic: "Sliding Window", completed: 0, total: 3 },
    { topic: "Binary Search", completed: 1, total: 4 },
    { topic: "Linked Lists", completed: 0, total: 3 },
  ];

  return (
    <Card className="shadow-soft">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-muted text-brand">
            <GraduationCap className="h-4 w-4" />
          </div>
          <CardTitle className="text-lg">Study Plan</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {plan.map((item, i) => {
            const Icon = topicIcons[item.topic] ?? Hash;
            const pct = item.total > 0 ? (item.completed / item.total) * 100 : 0;
            const isComplete = pct === 100;
            const isStarted = pct > 0 && !isComplete;

            return (
              <div
                key={item.topic}
                className="group flex items-center gap-4 rounded-lg border bg-card p-3 transition-all duration-200 hover:border-brand/20 hover:shadow-soft animate-fade-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-colors",
                    isComplete
                      ? "bg-success/10 text-success"
                      : isStarted
                      ? "bg-brand-muted text-brand"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-card-foreground">
                      {item.topic}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        isComplete
                          ? "text-success"
                          : isStarted
                          ? "text-brand"
                          : "text-muted-foreground"
                      )}
                    >
                      {item.completed}/{item.total}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700 ease-out",
                        isComplete
                          ? "bg-success"
                          : isStarted
                          ? "bg-brand"
                          : "bg-transparent"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 flex-shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

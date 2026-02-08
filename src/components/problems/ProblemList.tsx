"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Problem } from "@/types";

const difficultyConfig: Record<string, { class: string; dot: string }> = {
  easy: {
    class: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  medium: {
    class: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  hard: {
    class: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
};

interface ProblemListProps {
  problems: Problem[];
}

export default function ProblemList({ problems }: ProblemListProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {problems.map((problem, i) => {
        const config = difficultyConfig[problem.difficulty];
        const solved = false; // placeholder

        return (
          <Link
            key={problem.id}
            href={`/problems/${problem.id}`}
            className="animate-fade-in group"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div
              className={cn(
                "flex items-center gap-4 rounded-xl border bg-card p-4 shadow-soft transition-all duration-200",
                "hover:-translate-y-0.5 hover:shadow-lifted hover:border-brand/20",
                "group-focus-visible:ring-2 group-focus-visible:ring-brand"
              )}
            >
              {/* Status icon */}
              <div className="flex-shrink-0">
                {solved ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground/30" />
                )}
              </div>

              {/* Problem info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-card-foreground group-hover:text-brand transition-colors duration-200">
                    {problem.title}
                  </span>
                </div>
                <span className="mt-0.5 text-xs text-muted-foreground">
                  {problem.category}
                </span>
              </div>

              {/* Difficulty badge */}
              <Badge
                variant="outline"
                className={cn(
                  "flex items-center gap-1.5 font-medium capitalize",
                  config?.class
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", config?.dot)} />
                {problem.difficulty}
              </Badge>

              {/* Arrow */}
              <ChevronRight className="h-4 w-4 text-muted-foreground/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

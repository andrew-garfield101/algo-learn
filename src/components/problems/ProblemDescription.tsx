"use client";

import { Badge } from "@/components/ui/badge";
import { Copy, Check, FileText } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Problem } from "@/types";

const difficultyConfig: Record<string, { class: string; dot: string; border: string }> = {
  easy: {
    class: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    border: "border-l-emerald-400",
  },
  medium: {
    class: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    border: "border-l-amber-400",
  },
  hard: {
    class: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
    border: "border-l-red-400",
  },
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="rounded p-1 text-muted-foreground/50 transition-colors hover:bg-secondary hover:text-muted-foreground"
    >
      {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

interface ProblemDescriptionProps {
  problem: Problem;
}

export default function ProblemDescription({ problem }: ProblemDescriptionProps) {
  const config = difficultyConfig[problem.difficulty];

  return (
    <div className={cn("flex h-full flex-col overflow-y-auto border-l-4", config?.border)}>
      {/* Header */}
      <div className="border-b bg-card p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-card-foreground">{problem.title}</h2>
          <Badge
            variant="outline"
            className={cn("flex-shrink-0 items-center gap-1.5 capitalize", config?.class)}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", config?.dot)} />
            {problem.difficulty}
          </Badge>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <FileText className="h-3 w-3" />
          {problem.category}
        </div>
      </div>

      {/* Description */}
      <div className="flex-1 p-5">
        <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
          {problem.description}
        </div>

        {/* Test Cases */}
        {problem.testCases.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Examples</h3>
            <div className="space-y-3">
              {problem.testCases.map((tc, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg border bg-secondary/50"
                >
                  <div className="flex items-center justify-between border-b bg-secondary/80 px-3 py-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Example {i + 1}
                    </span>
                    <CopyButton text={`Input: ${tc.input}\nExpected: ${tc.expected}`} />
                  </div>
                  <div className="space-y-1.5 p-3 font-mono text-xs">
                    <div className="flex gap-2">
                      <span className="font-semibold text-muted-foreground">Input:</span>
                      <span className="text-foreground">{tc.input}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-semibold text-muted-foreground">Output:</span>
                      <span className="text-success font-medium">{tc.expected}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

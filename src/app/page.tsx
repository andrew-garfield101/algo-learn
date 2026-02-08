import Link from "next/link";
import {
  Code2,
  Brain,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Zap,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-muted px-4 py-1.5 text-sm font-medium text-brand">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Learning Platform
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Master Algorithms with{" "}
            <span className="text-gradient">AI-Powered Guidance</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up animate-delay-100 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Practice coding problems, get instant AI hints, and track your
            progress. Build real problem-solving skills at your own pace.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up animate-delay-200 mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="bg-gradient-brand px-8 shadow-glow transition-all duration-200 hover:shadow-glow-lg hover:brightness-110"
            >
              <Link href="/problems" className="gap-2">
                Start Practicing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-border/60 px-8 transition-all duration-200 hover:border-brand/30 hover:bg-brand-muted"
            >
              <Link href="/dashboard">View Dashboard</Link>
            </Button>
          </div>

          {/* Stats row */}
          <div className="animate-fade-in-up animate-delay-300 mt-16 flex items-center gap-8 text-sm text-muted-foreground sm:gap-12">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Trophy className="h-4 w-4" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">50+</div>
                <div className="text-xs">Problems</div>
              </div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                <Brain className="h-4 w-4" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">AI Tutor</div>
                <div className="text-xs">Always available</div>
              </div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Zap className="h-4 w-4" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">Instant</div>
                <div className="text-xs">Feedback</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Everything you need to{" "}
            <span className="text-gradient">level up</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            A complete toolkit for mastering data structures and algorithms.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Code2,
              title: "Built-in Code Editor",
              description:
                "Write and test solutions with a full-featured Monaco editor with syntax highlighting and auto-completion.",
              color: "bg-blue-100 text-blue-600",
              borderColor: "hover:border-blue-200",
            },
            {
              icon: Brain,
              title: "AI-Powered Hints",
              description:
                "Stuck on a problem? Get targeted hints from Claude that guide you toward the solution without spoiling it.",
              color: "bg-purple-100 text-purple-600",
              borderColor: "hover:border-purple-200",
            },
            {
              icon: MessageSquare,
              title: "Track Your Progress",
              description:
                "Monitor solved problems, attempts, and runtime improvements on your personal dashboard.",
              color: "bg-green-100 text-green-600",
              borderColor: "hover:border-green-200",
            },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative rounded-xl border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted ${feature.borderColor}`}
              style={{ animationDelay: `${i * 100 + 200}ms` }}
            >
              <div
                className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg ${feature.color} transition-transform duration-300 group-hover:scale-110`}
              >
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-card-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

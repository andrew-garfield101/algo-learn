"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, BookOpen, LayoutDashboard, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/problems", label: "Problems", icon: BookOpen },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50 shadow-soft">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-lg transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand text-white shadow-glow">
            <Code2 className="h-4 w-4" />
          </div>
          <span className="text-gradient">AlgoLearn</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-brand bg-brand-muted"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-brand" />
                )}
              </Link>
            );
          })}

          <div className="ml-2 h-6 w-px bg-border" />

          <button className="ml-2 flex items-center gap-2 rounded-lg bg-gradient-brand px-4 py-2 text-sm font-medium text-white shadow-glow transition-all duration-200 hover:shadow-glow-lg hover:brightness-110">
            <LogIn className="h-4 w-4" />
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}

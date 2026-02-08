"use client";

import Link from "next/link";
import { BookOpen, LayoutDashboard, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  return (
    <aside className="flex w-56 flex-col border-r bg-background p-4">
      <nav className="flex flex-col gap-1">
        <Button variant="ghost" className="justify-start" asChild>
          <Link href="/problems">
            <BookOpen className="mr-2 h-4 w-4" />
            Problems
          </Link>
        </Button>
        <Button variant="ghost" className="justify-start" asChild>
          <Link href="/dashboard">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Link>
        </Button>
        <Button variant="ghost" className="justify-start" asChild>
          <Link href="#">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Link>
        </Button>
      </nav>
    </aside>
  );
}

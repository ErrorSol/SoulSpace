"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn, getGreeting, isMidnightMode } from "@/lib/utils";
import {
  LayoutDashboard,
  MessageCircle,
  Heart,
  BookOpen,
  Radar,
  Trophy,
  Users,
  Sparkles,
  Target,
  Mic,
  Moon,
  Settings,
  Home,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { APP_NAME } from "@/lib/constants";
import { useSoulSpace } from "@/lib/storage/store";

const navItems = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/companion", label: "AI Companion", icon: MessageCircle },
  { href: "/app/rescue", label: "Rescue Mode", icon: Heart },
  { href: "/app/mood", label: "Mood Tracker", icon: Radar },
  { href: "/app/journal", label: "Journal", icon: BookOpen },
  { href: "/app/twin", label: "Digital Twin", icon: Radar },
  { href: "/app/missions", label: "Missions", icon: Trophy },
  { href: "/app/community", label: "Community", icon: Users },
  { href: "/app/memories", label: "Memory Vault", icon: Sparkles },
  { href: "/app/future-self", label: "Future Self", icon: Target },
  { href: "/app/voice", label: "Voice", icon: Mic },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const midnight = isMidnightMode();
  const displayName = useSoulSpace((s) => s.displayName);

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <Link href="/app" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-semibold">{APP_NAME}</span>
        </Link>
        <p className="text-xs text-muted mt-2">
          Guest · {displayName}
        </p>
        {midnight && (
          <div className="flex items-center gap-1.5 mt-2 text-xs text-orange-300/80">
            <Moon className="w-3 h-3" />
            Midnight Companion active
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/app" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                active
                  ? "bg-primary/20 text-primary-light"
                  : "text-muted hover:text-foreground hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-1">
        <Link
          href="/app/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-foreground hover:bg-white/5"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-foreground hover:bg-white/5 w-full"
        >
          <Home className="w-4 h-4" />
          Back to home
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 glass rounded-xl p-2"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className="hidden lg:flex w-64 border-r border-white/10 flex-col fixed inset-y-0 left-0 z-40 glass-strong">
        {sidebar}
      </aside>

      {mobileOpen && (
        <aside className="lg:hidden fixed inset-y-0 left-0 w-64 z-40 glass-strong">
          {sidebar}
        </aside>
      )}
    </>
  );
}

export function AppHeader({ title }: { title?: string }) {
  const displayName = useSoulSpace((s) => s.displayName);
  return (
    <header className="mb-8">
      <p className="text-sm text-muted mb-1">
        {getGreeting()}, {displayName}
      </p>
      {title && <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>}
    </header>
  );
}

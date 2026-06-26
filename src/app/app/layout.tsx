"use client";

import { AppSidebar } from "@/components/app/sidebar";
import { GuestProvider } from "@/components/app/guest-provider";
import { isMidnightMode } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const midnight = isMidnightMode();

  return (
    <GuestProvider>
      <div
        className={cn(
          "min-h-screen flex",
          midnight ? "bg-midnight" : "bg-gradient-radial"
        )}
      >
        <AppSidebar />
        <main className="flex-1 lg:ml-64 p-4 md:p-8 pt-16 lg:pt-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    </GuestProvider>
  );
}

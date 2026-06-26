"use client";

import { useEffect } from "react";
import { useSoulSpace } from "@/lib/storage/store";

export function GuestProvider({ children }: { children: React.ReactNode }) {
  const enterAsGuest = useSoulSpace((s) => s.enterAsGuest);
  const ensureDailyMissions = useSoulSpace((s) => s.ensureDailyMissions);

  useEffect(() => {
    enterAsGuest();
    ensureDailyMissions();
  }, [enterAsGuest, ensureDailyMissions]);

  return <>{children}</>;
}

"use client";

import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useSoulSpace, useProfileStats } from "@/lib/storage/store";
import { CheckCircle2, Trophy } from "lucide-react";

export default function MissionsPage() {
  const missions = useSoulSpace((s) => s.missions);
  const toggleMission = useSoulSpace((s) => s.toggleMission);
  const stats = useProfileStats();

  return (
    <div>
      <AppHeader title="Healing Missions" />

      <Card glow className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted">Level {stats.level}</p>
              <p className="text-xl font-bold">{stats.levelTitle}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold gradient-text">{stats.xp} XP</p>
            </div>
          </div>
          <Progress value={stats.levelProgress} />
          <p className="text-xs text-muted mt-2">
            {stats.nextLevelXp - stats.xp} XP to next level
          </p>
        </CardContent>
      </Card>

      <h2 className="font-semibold mb-4">Today&apos;s Missions</h2>
      <div className="space-y-3">
        {missions.map((mission) => (
          <Card
            key={mission.id}
            className={`cursor-pointer transition-all ${mission.completed ? "border-emerald-500/30 opacity-75" : ""}`}
            onClick={() => toggleMission(mission.id)}
          >
            <CardContent className="py-4 flex items-center gap-3">
              <CheckCircle2 className={`w-5 h-5 shrink-0 ${mission.completed ? "text-emerald-400" : "text-muted"}`} />
              <div className="flex-1">
                <p className={`text-sm font-medium ${mission.completed ? "line-through text-muted" : ""}`}>
                  {mission.title}
                </p>
                <p className="text-xs text-muted capitalize">{mission.category}</p>
              </div>
              <span className="text-xs text-accent font-medium">+{mission.xp_reward} XP</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

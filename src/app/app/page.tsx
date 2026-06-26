"use client";

import { motion } from "framer-motion";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  Heart,
  Trophy,
  Flame,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
} from "recharts";
import { useSoulSpace, useProfileStats } from "@/lib/storage/store";

const quickActions = [
  { href: "/app/companion", icon: MessageCircle, label: "Talk to Soul", color: "#6D5EF5" },
  { href: "/app/rescue", icon: Heart, label: "Rescue Mode", color: "#EF4444" },
  { href: "/app/mood", icon: TrendingUp, label: "Log Mood", color: "#10B981" },
  { href: "/app/missions", icon: Trophy, label: "Daily Mission", color: "#FBBF24" },
];

export default function DashboardPage() {
  const getWeeklyMoodData = useSoulSpace((s) => s.getWeeklyMoodData);
  const missions = useSoulSpace((s) => s.missions);
  const stats = useProfileStats();
  const moodTrend = getWeeklyMoodData();
  const nextMission = missions.find((m) => !m.completed);

  return (
    <div>
      <AppHeader title="Your space" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Emotional Score", value: `${stats.emotionalScore}`, icon: TrendingUp, color: "#6D5EF5" },
          { label: "Streak", value: `${stats.streakDays} days`, icon: Flame, color: "#F59E0B" },
          { label: "Level", value: stats.levelTitle, icon: Trophy, color: "#10B981" },
          { label: "XP", value: `${stats.xp}`, icon: TrendingUp, color: "#00D4FF" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">{stat.label}</span>
                  <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {quickActions.map((action, i) => (
          <motion.div
            key={action.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
          >
            <Link href={action.href}>
              <Card className="hover:shadow-glow transition-all cursor-pointer group">
                <CardContent className="pt-4 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${action.color}20` }}
                  >
                    <action.icon className="w-5 h-5" style={{ color: action.color }} />
                  </div>
                  <span className="font-medium flex-1">{action.label}</span>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-foreground transition-colors" />
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base">Mood This Week</CardTitle>
          </CardHeader>
          <CardContent>
            {moodTrend.some((d) => d.score > 0) ? (
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={moodTrend}>
                  <defs>
                    <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6D5EF5" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#6D5EF5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#71717A" fontSize={12} />
                  <Area type="monotone" dataKey="score" stroke="#6D5EF5" fill="url(#dashGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-muted py-8 text-center">
                Log your first mood to see trends here.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Today&apos;s Mission</CardTitle>
          </CardHeader>
          <CardContent>
            {nextMission ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium">{nextMission.title}</p>
                    <p className="text-xs text-muted">+{nextMission.xp_reward} XP</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-muted mb-1">
                    <span>Level progress</span>
                    <span>{stats.xp} / {stats.nextLevelXp} XP</span>
                  </div>
                  <Progress value={stats.levelProgress} />
                </div>
              </>
            ) : (
              <p className="text-sm text-muted mb-4">All missions completed today!</p>
            )}
            <Button className="w-full" asChild>
              <Link href="/app/missions">View Missions</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

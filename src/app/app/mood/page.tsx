"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { EMOTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useSoulSpace } from "@/lib/storage/store";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
} from "recharts";

export default function MoodPage() {
  const [score, setScore] = useState(5);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const addMoodLog = useSoulSpace((s) => s.addMoodLog);
  const moodLogs = useSoulSpace((s) => s.moodLogs);

  const weeklyData = moodLogs.slice(0, 7).reverse().map((log) => ({
    day: new Date(log.created_at).toLocaleDateString("en-US", { weekday: "short" }),
    score: log.mood_score,
  }));

  const toggleEmotion = (id: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    addMoodLog({
      mood_score: score,
      emotions: selectedEmotions,
      notes: notes || null,
    });
    setSaved(true);
    setNotes("");
    setSelectedEmotions([]);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <AppHeader title="Mood Tracker" />

      <div className="grid md:grid-cols-2 gap-6">
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base">How are you feeling?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted">Mood Score</span>
                <span className="font-bold text-2xl gradient-text">{score}/10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div>
              <p className="text-sm text-muted mb-3">Select emotions</p>
              <div className="flex flex-wrap gap-2">
                {EMOTIONS.map((emotion) => (
                  <button
                    key={emotion.id}
                    type="button"
                    onClick={() => toggleEmotion(emotion.id)}
                    className={cn(
                      "glass rounded-full px-3 py-1.5 text-xs transition-all",
                      selectedEmotions.includes(emotion.id) && "ring-2 ring-primary/50 bg-primary/10"
                    )}
                  >
                    {emotion.emoji} {emotion.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-muted mb-2">Notes (optional)</p>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What's contributing to how you feel?"
              />
            </div>

            <Button className="w-full" onClick={handleSave}>
              {saved ? "Saved locally ✓" : "Log Mood"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="moodGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6D5EF5" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#6D5EF5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#71717A" fontSize={12} />
                  <YAxis domain={[0, 10]} stroke="#71717A" fontSize={12} />
                  <Area type="monotone" dataKey="score" stroke="#6D5EF5" fill="url(#moodGrad2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-muted py-12 text-center">No mood logs yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { BookOpen, Sparkles } from "lucide-react";
import { useSoulSpace } from "@/lib/storage/store";
import { formatDate } from "@/lib/utils";

function generateInsight(content: string): string {
  if (content.toLowerCase().includes("grateful") || content.toLowerCase().includes("thankful")) {
    return "Gratitude shows up in your writing — that's linked to improved mood over time. Keep noticing the good.";
  }
  if (content.length > 200) {
    return "You're processing deeply today. Naming feelings in writing helps reduce their intensity. This is real progress.";
  }
  return "Writing consistently builds self-awareness. Even short entries create meaningful patterns over time.";
}

export default function JournalPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [insights, setInsights] = useState<string | null>(null);
  const addJournalEntry = useSoulSpace((s) => s.addJournalEntry);
  const journalEntries = useSoulSpace((s) => s.journalEntries);

  const handleSave = () => {
    if (!content.trim()) return;
    const insight = generateInsight(content);
    addJournalEntry({
      title: title || null,
      content,
      mood_score: null,
      ai_insights: insight,
    });
    setInsights(insight);
    setTitle("");
    setContent("");
  };

  return (
    <div>
      <AppHeader title="AI Journal" />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                New Entry
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Entry title (optional)"
              />
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind? Write freely..."
                className="min-h-[200px]"
              />
              <Button onClick={handleSave} disabled={!content.trim()}>
                Save Entry
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {insights && (
            <Card className="border-primary/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Insight</span>
                </div>
                <p className="text-sm leading-relaxed text-muted">{insights}</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Entries</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {journalEntries.length === 0 ? (
                <p className="text-sm text-muted">No entries yet.</p>
              ) : (
                journalEntries.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="py-2 border-b border-white/5 last:border-0">
                    <p className="text-sm font-medium">{entry.title || "Untitled"}</p>
                    <p className="text-xs text-muted">{formatDate(entry.created_at)}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

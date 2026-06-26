"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Sparkles, Users, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useSoulSpace } from "@/lib/storage/store";

const challenges = [
  { id: 1, text: "Send one message to someone you care about", xp: 20, done: false },
  { id: 2, text: "Step outside for 5 minutes", xp: 15, done: false },
  { id: 3, text: "Write down one thing you're grateful for", xp: 10, done: true },
  { id: 4, text: "Listen to your favorite song", xp: 10, done: false },
];

export default function RescuePage() {
  const storedMemories = useSoulSpace((s) => s.memories);
  const memoryTexts = storedMemories.length > 0
    ? storedMemories.slice(0, 3).map((m) => m.content)
    : [
        "That sunset walk where you felt completely at peace",
        "When someone said they're proud of you",
        "The day you tried something new and surprised yourself",
      ];
  const [completed, setCompleted] = useState<number[]>([3]);
  const [activated, setActivated] = useState(false);

  const toggleChallenge = (id: number) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  if (!activated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-red-400" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Feeling lonely?</h1>
          <p className="text-muted mb-8 leading-relaxed">
            You&apos;re not alone in this feeling. Rescue Mode is here to wrap
            you in warmth, encouragement, and small steps toward connection.
          </p>
          <Button size="lg" onClick={() => setActivated(true)}>
            Activate Rescue Mode
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div>
      <AppHeader title="Loneliness Rescue" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        <Card glow className="border-red-500/20">
          <CardContent className="pt-6">
            <p className="text-lg leading-relaxed">
              💜 Hey. I know loneliness can feel like a heavy blanket. But you
              reached out — and that takes courage. I&apos;m right here with you.
            </p>
            <Button className="mt-4" asChild>
              <Link href="/app/companion?mode=rescue">
                <MessageCircle className="w-4 h-4" />
                Talk to Soul
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div>
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Positive Memories
          </h2>
          <div className="space-y-2">
            {memoryTexts.map((memory, i) => (
              <Card key={i}>
                <CardContent className="py-3 text-sm">{memory}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Small Challenges</h2>
          <div className="space-y-2">
            {challenges.map((c) => (
              <Card
                key={c.id}
                className={`cursor-pointer transition-all ${
                  completed.includes(c.id) ? "border-emerald-500/30" : ""
                }`}
                onClick={() => toggleChallenge(c.id)}
              >
                <CardContent className="py-3 flex items-center gap-3">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      completed.includes(c.id)
                        ? "text-emerald-400"
                        : "text-muted"
                    }`}
                  />
                  <span
                    className={`text-sm flex-1 ${
                      completed.includes(c.id) ? "line-through text-muted" : ""
                    }`}
                  >
                    {c.text}
                  </span>
                  <span className="text-xs text-accent">+{c.xp} XP</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card>
          <CardContent className="pt-6 flex items-center gap-3">
            <Users className="w-5 h-5 text-primary-light" />
            <div className="flex-1">
              <p className="font-medium text-sm">Join Night Owls</p>
              <p className="text-xs text-muted">634 members who understand</p>
            </div>
            <Button variant="secondary" size="sm" asChild>
              <Link href="/app/community">Join</Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

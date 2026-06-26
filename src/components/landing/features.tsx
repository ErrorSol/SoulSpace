"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Heart,
  MessageCircle,
  Moon,
  Radar,
  Shield,
  Sparkles,
  Target,
  Users,
  Mic,
  BookOpen,
  Trophy,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageCircle,
    title: "AI Emotional Companion",
    description:
      "A trusted friend who listens, validates, and remembers your journey.",
    color: "#6D5EF5",
  },
  {
    icon: Radar,
    title: "Emotional Digital Twin",
    description:
      "Visualize your emotional state with animated radar charts over time.",
    color: "#00D4FF",
  },
  {
    icon: Heart,
    title: "Loneliness Rescue Mode",
    description:
      "Instant support when loneliness hits — with encouragement and small challenges.",
    color: "#EF4444",
  },
  {
    icon: Brain,
    title: "Mood Tracker",
    description:
      "Daily mood logging with voice notes, analytics, and emotional trends.",
    color: "#10B981",
  },
  {
    icon: BookOpen,
    title: "AI Journal",
    description:
      "Private journaling with AI summaries, insights, and pattern discovery.",
    color: "#F59E0B",
  },
  {
    icon: Users,
    title: "Safe Community",
    description:
      "Anonymous support circles with positive-only reactions. No toxicity.",
    color: "#8B5CF6",
  },
  {
    icon: Trophy,
    title: "Healing Missions",
    description:
      "Gamified daily missions — walk, meditate, connect. Earn XP and level up.",
    color: "#FBBF24",
  },
  {
    icon: Mic,
    title: "Voice Companion",
    description:
      "Talk naturally with speech-to-text and emotionally aware AI responses.",
    color: "#06B6D4",
  },
  {
    icon: Shield,
    title: "SOS Support System",
    description:
      "Detects high-risk messages and provides crisis resources immediately.",
    color: "#EF4444",
  },
  {
    icon: Sparkles,
    title: "Memory Vault",
    description:
      "Store happy memories. AI resurfaces them when you need them most.",
    color: "#A78BFA",
  },
  {
    icon: Target,
    title: "Future Self Chat",
    description:
      "Chat with the future you who overcame anxiety, built confidence, healed.",
    color: "#6D5EF5",
  },
  {
    icon: Moon,
    title: "Midnight Companion",
    description:
      "Warmer interface and gentler responses between 11PM and 5AM.",
    color: "#F97316",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything you need to{" "}
            <span className="gradient-text">feel whole again</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Twelve powerful features designed by psychologists, built by engineers,
            powered by AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full hover:shadow-glow transition-all duration-300 group cursor-default">
                <CardContent className="pt-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <feature.icon
                      className="w-6 h-6"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProblemStatement() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-sm font-medium mb-4 tracking-wider uppercase">
            The silent epidemic
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            1 in 4 people feel{" "}
            <span className="gradient-text">chronically lonely</span>
          </h2>
          <p className="text-muted text-lg leading-relaxed mb-8">
            Loneliness, anxiety, overthinking, heartbreak — these aren&apos;t
            weaknesses. They&apos;re human experiences that deserve understanding,
            not judgment. SoulSpace was built because everyone deserves to feel
            heard.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { stat: "61%", label: "feel more anxious than 5 years ago" },
              { stat: "3.3B", label: "people affected by loneliness" },
              { stat: "76%", label: "want emotional support but don't seek it" },
              { stat: "24/7", label: "SoulSpace is always here for you" },
            ].map((item) => (
              <div key={item.label} className="glass rounded-2xl p-4">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                  {item.stat}
                </div>
                <div className="text-xs text-muted">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

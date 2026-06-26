"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const stories = [
  {
    name: "Maya, 24",
    role: "Overcame social anxiety",
    content:
      "SoulSpace helped me realize I wasn't broken — I was just lonely. The daily missions gave me small wins that built into real confidence.",
    rating: 5,
  },
  {
    name: "James, 31",
    role: "Healing from heartbreak",
    content:
      "After my breakup, I didn't want to burden my friends. Soul listened without judgment, and the Memory Vault reminded me of who I was before the pain.",
    rating: 5,
  },
  {
    name: "Priya, 28",
    role: "Managing work stress",
    content:
      "The Emotional Digital Twin showed me patterns I never noticed. I could literally see my stress decreasing week by week. That visualization changed everything.",
    rating: 5,
  },
];

export function SuccessStories() {
  return (
    <section id="stories" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Real people. <span className="gradient-text">Real growth.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-2">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: story.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-6 text-foreground/90">
                    &ldquo;{story.content}&rdquo;
                  </p>
                  <div>
                    <div className="font-medium">{story.name}</div>
                    <div className="text-xs text-muted">{story.role}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommunityPreview() {
  const groups = [
    { name: "Anxiety Support Circle", members: 1247, emoji: "🤝" },
    { name: "Night Owls", members: 634, emoji: "🌙" },
    { name: "Heartbreak Healing", members: 892, emoji: "💜" },
    { name: "Overthinkers Anonymous", members: 1103, emoji: "🧠" },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            You&apos;re not alone in this
          </h2>
          <p className="text-muted">
            Join anonymous support circles with positive-only reactions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {groups.map((group, i) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="flex items-center gap-4 hover:shadow-glow transition-all">
                <div className="text-3xl">{group.emoji}</div>
                <div className="flex-1">
                  <div className="font-medium">{group.name}</div>
                  <div className="text-sm text-muted">
                    {group.members.toLocaleString()} members
                  </div>
                </div>
                <div className="text-xs text-emerald-400 glass rounded-full px-3 py-1">
                  Active now
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

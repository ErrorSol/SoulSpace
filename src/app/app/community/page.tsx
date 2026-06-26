"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, HeartHandshake, Sparkles, Sun } from "lucide-react";

const groups = [
  { id: 1, name: "Anxiety Support Circle", members: 1247, emoji: "🤝" },
  { id: 2, name: "Night Owls", members: 634, emoji: "🌙" },
  { id: 3, name: "Heartbreak Healing", members: 892, emoji: "💜" },
  { id: 4, name: "Overthinkers Anonymous", members: 1103, emoji: "🧠" },
];

const posts = [
  {
    id: 1,
    content:
      "Had my first good day in weeks. Small win but I'm celebrating it. Anyone else having a better day?",
    reactions: { heart: 24, hug: 18, strength: 12, hope: 8 },
    time: "2h ago",
  },
  {
    id: 2,
    content:
      "Does anyone else feel guilty for resting? Like I should always be productive? Trying to unlearn this.",
    reactions: { heart: 31, hug: 42, strength: 15, hope: 6 },
    time: "4h ago",
  },
  {
    id: 3,
    content:
      "Sent a message to an old friend today. Was terrified but they responded warmly. Small steps matter.",
    reactions: { heart: 56, hug: 23, strength: 34, hope: 19 },
    time: "6h ago",
  },
];

const reactionIcons = {
  heart: { icon: Heart, label: "Heart", color: "#EF4444" },
  hug: { icon: HeartHandshake, label: "Hug", color: "#F59E0B" },
  strength: { icon: Sparkles, label: "Strength", color: "#6D5EF5" },
  hope: { icon: Sun, label: "Hope", color: "#FBBF24" },
};

export default function CommunityPage() {
  const [newPost, setNewPost] = useState("");
  const [showCompose, setShowCompose] = useState(false);

  return (
    <div>
      <AppHeader title="Safe Community" />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <h2 className="font-semibold text-sm">Support Circles</h2>
          {groups.map((group) => (
            <Card key={group.id} className="cursor-pointer hover:shadow-glow transition-all">
              <CardContent className="py-3 flex items-center gap-3">
                <span className="text-2xl">{group.emoji}</span>
                <div>
                  <p className="text-sm font-medium">{group.name}</p>
                  <p className="text-xs text-muted">
                    {group.members.toLocaleString()} members
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="md:col-span-2 space-y-4">
          <Button onClick={() => setShowCompose(!showCompose)} className="w-full">
            Share anonymously
          </Button>

          {showCompose && (
            <Card glow>
              <CardContent className="pt-4 space-y-3">
                <Textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Share what's on your heart... (posted anonymously)"
                />
                <Button size="sm" onClick={() => { setNewPost(""); setShowCompose(false); }}>
                  Post
                </Button>
              </CardContent>
            </Card>
          )}

          {posts.map((post) => (
            <Card key={post.id}>
              <CardContent className="pt-4">
                <p className="text-sm leading-relaxed mb-4">{post.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {Object.entries(reactionIcons).map(([key, { icon: Icon, color }]) => (
                      <button
                        key={key}
                        className="flex items-center gap-1 glass rounded-full px-2.5 py-1 text-xs hover:bg-white/10 transition-colors"
                      >
                        <Icon className="w-3 h-3" style={{ color }} />
                        {post.reactions[key as keyof typeof post.reactions]}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-muted">{post.time}</span>
                </div>
              </CardContent>
            </Card>
          ))}

          <p className="text-xs text-muted text-center">
            Positive reactions only. No toxicity. Report harmful content anytime.
          </p>
        </div>
      </div>
    </div>
  );
}

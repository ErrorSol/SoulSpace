"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Target } from "lucide-react";

const presetGoals = [
  "Overcome social anxiety",
  "Build unshakeable confidence",
  "Heal from heartbreak",
  "Stop overthinking everything",
  "Find my purpose",
];

export default function FutureSelfPage() {
  const [goal, setGoal] = useState("");
  const [active, setActive] = useState(false);
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const startChat = (selectedGoal: string) => {
    setGoal(selectedGoal);
    setActive(true);
    setMessages([
      {
        role: "assistant",
        content: `Hey... it's me. Your future self. I know this might feel strange, but I want you to know — I made it. I overcame ${selectedGoal.toLowerCase()}, and I'm living proof that you will too.\n\nI remember sitting exactly where you are now, feeling like it was impossible. It wasn't easy, but it was worth every step.\n\nWhat would you like to ask the version of you who already made it through?`,
      },
    ]);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          mode: "future_self",
          futureSelfGoal: goal,
          history: messages.slice(-10),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.content },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I remember asking that same question. The answer came not from thinking, but from taking one small step at a time. Trust the process — I did, and look where we are now.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!active) {
    return (
      <div>
        <AppHeader title="Future Self Chat" />

        <Card glow className="mb-8">
          <CardContent className="pt-6 text-center">
            <Target className="w-12 h-12 text-primary-light mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">
              Chat with your future self
            </h2>
            <p className="text-sm text-muted max-w-md mx-auto mb-6">
              Set a goal and meet the version of you who has already achieved it.
              Your future self becomes your mentor.
            </p>
          </CardContent>
        </Card>

        <h3 className="font-semibold mb-4">Choose a goal or create your own</h3>
        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {presetGoals.map((g) => (
            <Card
              key={g}
              className="cursor-pointer hover:shadow-glow transition-all"
              onClick={() => startChat(g)}
            >
              <CardContent className="py-4 text-sm font-medium">{g}</CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Or type your own goal..."
          />
          <Button onClick={() => goal && startChat(goal)} disabled={!goal}>
            Begin
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <AppHeader title={`Future Self: ${goal}`} />

      <Card className="flex-1 flex flex-col overflow-hidden" glow>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "user"
                    ? "bg-primary/20"
                    : "bg-gradient-to-br from-amber-500 to-orange-500"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="w-4 h-4 text-primary-light" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user" ? "bg-primary/20" : "glass"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask your future self..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Button onClick={sendMessage} disabled={loading} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}

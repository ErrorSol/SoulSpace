"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppHeader } from "@/components/app/sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, AlertTriangle } from "lucide-react";
import { CRISIS_RESOURCES } from "@/lib/constants";
import { useSoulSpace } from "@/lib/storage/store";
import { getDemoAIResponse } from "@/lib/ai/demo-responses";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  crisis?: boolean;
}

export default function CompanionPage() {
  const displayName = useSoulSpace((s) => s.displayName);
  const memories = useSoulSpace((s) => s.memories);
  const moodLogs = useSoulSpace((s) => s.moodLogs);
  const addChatMessage = useSoulSpace((s) => s.addChatMessage);
  const storedChat = useSoulSpace((s) => s.companionChat);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (storedChat.length > 0) {
      return storedChat.map((m) => ({ role: m.role, content: m.content }));
    }
    return [{
      role: "assistant",
      content: `Hey ${displayName}. I'm Soul, your companion. Whatever's on your mind — big or small — I'm here to listen. How are you feeling right now?`,
    }];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCrisis, setShowCrisis] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    addChatMessage({ role: "user", content: userMsg });
    setLoading(true);

    const memoryStrings = memories.slice(0, 5).map((m) => `${m.title}: ${m.content}`);
    const recentMood = moodLogs[0]?.mood_score;

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          mode: "companion",
          history: messages.slice(-10),
          displayName,
          memories: memoryStrings,
          recentMood,
        }),
      });

      const data = await res.json();
      const reply = data.content || getDemoAIResponse(userMsg);
      setMessages((prev) => [...prev, { role: "assistant", content: reply, crisis: data.risk_level === "high" || data.risk_level === "medium" }]);
      addChatMessage({ role: "assistant", content: reply });

      if (data.risk_level === "high" || data.risk_level === "medium") {
        setShowCrisis(true);
      }
    } catch {
      const reply = getDemoAIResponse(userMsg);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      addChatMessage({ role: "assistant", content: reply });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <AppHeader title="AI Companion" />

      {showCrisis && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 glass border border-amber-500/30 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm mb-2">You matter. Please reach out for support:</p>
              {CRISIS_RESOURCES.map((r) => (
                <p key={r.name} className="text-xs text-muted mb-1">
                  <strong className="text-foreground">{r.name}</strong>: {"phone" in r ? r.phone : r.url}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <Card className="flex-1 flex flex-col overflow-hidden" glow>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-primary/20" : "bg-gradient-to-br from-primary to-accent"}`}>
                  {msg.role === "user" ? <User className="w-4 h-4 text-primary-light" /> : <Bot className="w-4 h-4 text-white" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "bg-primary/20" : "glass"}`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="glass rounded-2xl px-4 py-3 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div key={i} className="w-2 h-2 rounded-full bg-primary-light" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="p-4 border-t border-white/10 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Share what's on your mind..."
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

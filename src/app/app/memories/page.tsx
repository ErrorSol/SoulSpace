"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Plus, Star } from "lucide-react";
import { useSoulSpace } from "@/lib/storage/store";

export default function MemoriesPage() {
  const memories = useSoulSpace((s) => s.memories);
  const addMemory = useSoulSpace((s) => s.addMemory);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = () => {
    if (!title.trim() || !content.trim()) return;
    addMemory({ title, content, is_favorite: false });
    setTitle("");
    setContent("");
    setShowAdd(false);
  };

  return (
    <div>
      <AppHeader title="Memory Vault" />

      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-muted">
          Stored locally in your browser. Soul resurfaces them when you need them.
        </p>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="w-4 h-4" />
          Add Memory
        </Button>
      </div>

      {showAdd && (
        <Card glow className="mb-6">
          <CardContent className="pt-4 space-y-3">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Memory title" />
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Describe this happy moment..." />
            <Button onClick={handleAdd}>Save Memory</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {memories.length === 0 ? (
          <p className="text-sm text-muted col-span-2 text-center py-8">No memories saved yet.</p>
        ) : (
          memories.map((memory) => (
            <Card key={memory.id} className="hover:shadow-glow transition-all">
              <CardContent className="pt-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h3 className="font-medium text-sm">{memory.title}</h3>
                  </div>
                  {memory.is_favorite && <Star className="w-4 h-4 text-amber-400 fill-amber-400" />}
                </div>
                <p className="text-sm text-muted leading-relaxed">{memory.content}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

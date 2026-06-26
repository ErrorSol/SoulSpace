"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSoulSpace } from "@/lib/storage/store";

export default function SettingsPage() {
  const displayName = useSoulSpace((s) => s.displayName);
  const setDisplayName = useSoulSpace((s) => s.setDisplayName);
  const clearAllData = useSoulSpace((s) => s.clearAllData);
  const [name, setName] = useState(displayName);
  const [saved, setSaved] = useState(false);

  const handleSaveName = () => {
    setDisplayName(name);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <AppHeader title="Settings" />

      <div className="space-y-6 max-w-2xl">
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base">Your Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted">
              You&apos;re using SoulSpace as a guest. All data is saved locally in this browser — no account or API keys needed.
            </p>
            <div>
              <label className="text-sm text-muted mb-1.5 block">Display Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" />
            </div>
            <Button onClick={handleSaveName}>{saved ? "Saved ✓" : "Save Name"}</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Data & Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted">
              Mood logs, journal entries, memories, and chat history are stored in your browser&apos;s local storage. Clearing browser data will remove them.
            </p>
            <Button variant="destructive" onClick={() => {
              if (confirm("Clear all local SoulSpace data? This cannot be undone.")) {
                clearAllData();
                setName("Friend");
              }
            }}>
              Clear All Local Data
            </Button>
          </CardContent>
        </Card>

        <p className="text-xs text-muted">
          SoulSpace is an AI emotional companion, not a licensed therapy service.
          If you&apos;re in crisis, please call 988.
        </p>
      </div>
    </div>
  );
}

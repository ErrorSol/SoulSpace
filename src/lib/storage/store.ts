"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MISSION_TEMPLATES } from "@/lib/constants";
import { calculateLevel } from "@/lib/utils";

type TwinSnapshot = {
  stress: number;
  confidence: number;
  energy: number;
  happiness: number;
  social: number;
  motivation: number;
  date: string;
};

type LocalTwinData = {
  stress: number;
  confidence: number;
  energy: number;
  happiness: number;
  social: number;
  motivation: number;
  history: TwinSnapshot[];
};

export interface LocalMoodLog {
  id: string;
  mood_score: number;
  emotions: string[];
  notes: string | null;
  created_at: string;
}

export interface LocalJournalEntry {
  id: string;
  title: string | null;
  content: string;
  mood_score: number | null;
  ai_insights: string | null;
  created_at: string;
}

export interface LocalMemory {
  id: string;
  title: string;
  content: string;
  is_favorite: boolean;
  created_at: string;
}

export interface LocalMission {
  id: string;
  title: string;
  category: string;
  xp_reward: number;
  completed: boolean;
  mission_date: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface LocalCommunityPost {
  id: string;
  content: string;
  reactions: { heart: number; hug: number; strength: number; hope: number };
  created_at: string;
}

interface SoulSpaceState {
  displayName: string;
  xp: number;
  streakDays: number;
  lastCheckIn: string | null;
  twinData: LocalTwinData;
  moodLogs: LocalMoodLog[];
  journalEntries: LocalJournalEntry[];
  memories: LocalMemory[];
  missions: LocalMission[];
  companionChat: ChatMessage[];
  communityPosts: LocalCommunityPost[];
  isGuest: boolean;

  setDisplayName: (name: string) => void;
  enterAsGuest: (name?: string) => void;
  clearAllData: () => void;
  addMoodLog: (log: Omit<LocalMoodLog, "id" | "created_at">) => void;
  addJournalEntry: (entry: Omit<LocalJournalEntry, "id" | "created_at">) => void;
  addMemory: (memory: Omit<LocalMemory, "id" | "created_at">) => void;
  toggleMission: (id: string) => void;
  addChatMessage: (msg: Omit<ChatMessage, "created_at">) => void;
  addCommunityPost: (content: string) => void;
  reactToPost: (postId: string, reaction: keyof LocalCommunityPost["reactions"]) => void;
  ensureDailyMissions: () => void;
  getEmotionalScore: () => number;
  getWeeklyMoodData: () => Array<{ day: string; score: number }>;
}

const defaultTwin: LocalTwinData = {
  stress: 50,
  confidence: 50,
  energy: 50,
  happiness: 50,
  social: 50,
  motivation: 50,
  history: [],
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function updateTwinFromMood(twin: LocalTwinData, score: number): LocalTwinData {
  const happiness = Math.min(100, score * 10);
  const stress = Math.max(0, 100 - score * 10);
  const confidence = Math.min(100, twin.confidence + (score >= 6 ? 2 : -1));
  const energy = Math.min(100, twin.energy + (score >= 5 ? 1 : -1));
  return {
    stress,
    confidence,
    energy,
    happiness,
    social: twin.social,
    motivation: twin.motivation,
    history: [
      ...twin.history.slice(-29),
      { stress, confidence, energy, happiness, social: twin.social, motivation: twin.motivation, date: new Date().toISOString() },
    ],
  };
}

function buildDailyMissions(): LocalMission[] {
  return MISSION_TEMPLATES.slice(0, 5).map((m, i) => ({
    id: `mission-${todayKey()}-${i}`,
    title: m.title,
    category: m.category,
    xp_reward: m.xp,
    completed: false,
    mission_date: todayKey(),
  }));
}

export const useSoulSpace = create<SoulSpaceState>()(
  persist(
    (set, get) => ({
      displayName: "Friend",
      xp: 0,
      streakDays: 0,
      lastCheckIn: null,
      twinData: defaultTwin,
      moodLogs: [],
      journalEntries: [],
      memories: [],
      missions: buildDailyMissions(),
      companionChat: [],
      communityPosts: [],
      isGuest: true,

      setDisplayName: (name) => set({ displayName: name.trim() || "Friend" }),

      enterAsGuest: (name) =>
        set({
          isGuest: true,
          displayName: name?.trim() || get().displayName || "Friend",
        }),

      clearAllData: () =>
        set({
          displayName: "Friend",
          xp: 0,
          streakDays: 0,
          lastCheckIn: null,
          twinData: defaultTwin,
          moodLogs: [],
          journalEntries: [],
          memories: [],
          missions: buildDailyMissions(),
          companionChat: [],
          communityPosts: [],
          isGuest: true,
        }),

      addMoodLog: (log) => {
        const entry: LocalMoodLog = {
          ...log,
          id: crypto.randomUUID(),
          created_at: new Date().toISOString(),
        };
        const today = todayKey();
        const last = get().lastCheckIn?.slice(0, 10);
        let streak = get().streakDays;
        if (last !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          streak = last === yesterday.toISOString().slice(0, 10) ? streak + 1 : 1;
        }
        set({
          moodLogs: [entry, ...get().moodLogs].slice(0, 100),
          twinData: updateTwinFromMood(get().twinData, log.mood_score),
          lastCheckIn: new Date().toISOString(),
          streakDays: streak,
        });
      },

      addJournalEntry: (entry) => {
        const newEntry: LocalJournalEntry = {
          ...entry,
          id: crypto.randomUUID(),
          created_at: new Date().toISOString(),
        };
        set({
          journalEntries: [newEntry, ...get().journalEntries].slice(0, 50),
          xp: get().xp + 10,
        });
      },

      addMemory: (memory) => {
        const newMemory: LocalMemory = {
          ...memory,
          id: crypto.randomUUID(),
          created_at: new Date().toISOString(),
        };
        set({ memories: [newMemory, ...get().memories].slice(0, 50) });
      },

      toggleMission: (id) => {
        let xpDelta = 0;
        const missions = get().missions.map((m) => {
          if (m.id !== id) return m;
          const nowCompleted = !m.completed;
          xpDelta = nowCompleted ? m.xp_reward : -m.xp_reward;
          return { ...m, completed: nowCompleted };
        });
        set({
          missions,
          xp: Math.max(0, get().xp + xpDelta),
        });
      },

      addChatMessage: (msg) =>
        set({
          companionChat: [
            ...get().companionChat,
            { ...msg, created_at: new Date().toISOString() },
          ].slice(-100),
        }),

      addCommunityPost: (content) => {
        const post: LocalCommunityPost = {
          id: crypto.randomUUID(),
          content,
          reactions: { heart: 0, hug: 0, strength: 0, hope: 0 },
          created_at: new Date().toISOString(),
        };
        set({ communityPosts: [post, ...get().communityPosts].slice(0, 30) });
      },

      reactToPost: (postId, reaction) => {
        set({
          communityPosts: get().communityPosts.map((p) =>
            p.id === postId
              ? { ...p, reactions: { ...p.reactions, [reaction]: p.reactions[reaction] + 1 } }
              : p
          ),
        });
      },

      ensureDailyMissions: () => {
        const today = todayKey();
        const hasToday = get().missions.some((m) => m.mission_date === today);
        if (!hasToday) set({ missions: buildDailyMissions() });
      },

      getEmotionalScore: () => {
        const latest = get().moodLogs[0];
        if (latest) return latest.mood_score * 10;
        return get().twinData.happiness;
      },

      getWeeklyMoodData: () => {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const logs = get().moodLogs.slice(0, 7).reverse();
        if (logs.length === 0) {
          return days.slice(1).concat(days[0]).map((day) => ({ day, score: 0 }));
        }
        return logs.map((log) => ({
          day: days[new Date(log.created_at).getDay()],
          score: log.mood_score,
        }));
      },
    }),
    { name: "soulspace-storage" }
  )
);

export function useProfileStats() {
  const xp = useSoulSpace((s) => s.xp);
  const streakDays = useSoulSpace((s) => s.streakDays);
  const getEmotionalScore = useSoulSpace((s) => s.getEmotionalScore);
  const levelInfo = calculateLevel(xp);
  return {
    xp,
    streakDays,
    emotionalScore: Math.round(getEmotionalScore()),
    level: levelInfo.level,
    levelTitle: levelInfo.title,
    levelProgress: levelInfo.progress,
    nextLevelXp: levelInfo.nextLevelXp,
  };
}

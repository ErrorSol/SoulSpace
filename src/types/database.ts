export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type SubscriptionTier = "free" | "premium";
export type MissionStatus = "pending" | "completed" | "skipped";
export type LevelTitle = "Explorer" | "Builder" | "Thriver" | "Inspire" | "Guide";

export interface Profile {
  id: string;
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  subscription_tier: SubscriptionTier;
  xp: number;
  level: number;
  level_title: LevelTitle;
  streak_days: number;
  last_check_in: string | null;
  emotional_score: number;
  twin_data: EmotionalTwinData;
  preferences: UserPreferences;
  created_at: string;
  updated_at: string;
}

export interface EmotionalTwinData {
  stress: number;
  confidence: number;
  energy: number;
  happiness: number;
  social: number;
  motivation: number;
  history: Array<EmotionalTwinData & { date: string }>;
}

export interface UserPreferences {
  midnight_mode_auto: boolean;
  notifications_enabled: boolean;
  voice_enabled: boolean;
  community_anonymous: boolean;
}

export interface Memory {
  id: string;
  user_id: string;
  title: string;
  content: string;
  mood_tag: string | null;
  image_url: string | null;
  is_favorite: boolean;
  created_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  mode: "companion" | "rescue" | "future_self" | "midnight" | "voice";
  future_self_goal: string | null;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: "user" | "assistant" | "system";
  content: string;
  emotion_detected: string | null;
  risk_level: "none" | "low" | "medium" | "high" | null;
  metadata: Json;
  created_at: string;
}

export interface JournalEntry {
  id: string;
  user_id: string;
  title: string | null;
  content: string;
  mood_score: number | null;
  emotions: string[];
  ai_summary: string | null;
  ai_insights: string | null;
  is_gratitude: boolean;
  voice_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface MoodLog {
  id: string;
  user_id: string;
  mood_score: number;
  emotions: string[];
  notes: string | null;
  voice_url: string | null;
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category: string;
  target_date: string | null;
  is_completed: boolean;
  future_self_persona: string | null;
  created_at: string;
}

export interface Mission {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category: string;
  xp_reward: number;
  status: MissionStatus;
  completed_at: string | null;
  mission_date: string;
  created_at: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  group_id: string | null;
  content: string;
  is_anonymous: boolean;
  reactions: Record<string, number>;
  created_at: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  member_count: number;
  is_support_circle: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

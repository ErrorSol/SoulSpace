export const APP_NAME = "SoulSpace";
export const APP_TAGLINE = "You don't have to carry everything alone.";

export const COLORS = {
  primary: "#6D5EF5",
  primaryLight: "#8B7CF8",
  primaryLighter: "#A78BFA",
  accent: "#00D4FF",
  background: "#0A0A0F",
  surface: "#12121A",
  surfaceLight: "#1A1A24",
} as const;

export const EMOTIONS = [
  { id: "happy", label: "Happy", emoji: "😊", color: "#10B981" },
  { id: "calm", label: "Calm", emoji: "😌", color: "#06B6D4" },
  { id: "anxious", label: "Anxious", emoji: "😰", color: "#F59E0B" },
  { id: "sad", label: "Sad", emoji: "😢", color: "#6366F1" },
  { id: "lonely", label: "Lonely", emoji: "😔", color: "#8B5CF6" },
  { id: "stressed", label: "Stressed", emoji: "😤", color: "#EF4444" },
  { id: "hopeful", label: "Hopeful", emoji: "🌟", color: "#FBBF24" },
  { id: "grateful", label: "Grateful", emoji: "🙏", color: "#34D399" },
] as const;

export const TWIN_DIMENSIONS = [
  { key: "stress", label: "Stress", color: "#EF4444" },
  { key: "confidence", label: "Confidence", color: "#10B981" },
  { key: "energy", label: "Energy", color: "#F59E0B" },
  { key: "happiness", label: "Happiness", color: "#6D5EF5" },
  { key: "social", label: "Social", color: "#00D4FF" },
  { key: "motivation", label: "Motivation", color: "#A78BFA" },
] as const;

export const MISSION_TEMPLATES = [
  { title: "Go for a walk", xp: 25, category: "movement" },
  { title: "Call a friend", xp: 30, category: "connection" },
  { title: "5-minute meditation", xp: 20, category: "mindfulness" },
  { title: "Write 3 gratitudes", xp: 15, category: "gratitude" },
  { title: "10-minute exercise", xp: 25, category: "movement" },
  { title: "Send a kind message", xp: 20, category: "connection" },
  { title: "Journal for 5 minutes", xp: 15, category: "reflection" },
  { title: "Deep breathing exercise", xp: 10, category: "mindfulness" },
] as const;

export const PRICING = {
  free: {
    name: "Free",
    price: 0,
    features: [
      "10 AI chats per day",
      "Basic mood tracking",
      "Community access",
      "Daily missions",
      "Memory vault (10 items)",
    ],
  },
  premium: {
    name: "Premium",
    price: 12.99,
    features: [
      "Unlimited AI chats",
      "Voice companion",
      "Advanced analytics",
      "Future Self Coach",
      "Personalized emotional plans",
      "Unlimited memory vault",
      "Priority support",
    ],
  },
} as const;

export const CRISIS_RESOURCES = [
  {
    name: "988 Suicide & Crisis Lifeline",
    phone: "988",
    description: "Free, confidential support 24/7",
  },
  {
    name: "Crisis Text Line",
    phone: "Text HOME to 741741",
    description: "Free crisis counseling via text",
  },
  {
    name: "International Association for Suicide Prevention",
    url: "https://www.iasp.info/resources/Crisis_Centres/",
    description: "Find crisis centers worldwide",
  },
] as const;

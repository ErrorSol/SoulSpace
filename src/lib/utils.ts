import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function isMidnightMode(): boolean {
  const hour = new Date().getHours();
  return hour >= 23 || hour < 5;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 23) return "Good evening";
  return "You're not alone tonight";
}

export function calculateLevel(xp: number): {
  level: number;
  title: string;
  progress: number;
  nextLevelXp: number;
} {
  const titles = ["Explorer", "Builder", "Thriver", "Inspire", "Guide"];
  const level = Math.floor(xp / 500) + 1;
  const currentLevelXp = (level - 1) * 500;
  const nextLevelXp = level * 500;
  const progress = ((xp - currentLevelXp) / 500) * 100;
  const titleIndex = Math.min(Math.floor((level - 1) / 2), titles.length - 1);
  return { level, title: titles[titleIndex], progress, nextLevelXp };
}

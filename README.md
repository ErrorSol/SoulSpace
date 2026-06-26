# SoulSpace

**You don't have to carry everything alone.**

SoulSpace is an AI-powered emotional wellbeing ecosystem designed to help people overcome loneliness, anxiety, overthinking, heartbreak, stress, and emotional struggles.

## Features

- **AI Emotional Companion** — Active listening, validation, memory, personalized support
- **Emotional Digital Twin** — Animated radar charts tracking 6 emotional dimensions
- **Loneliness Rescue Mode** — Instant warmth, positive memories, social challenges
- **Mood Tracker** — Daily logging with voice notes and analytics
- **AI Journal** — Private journaling with AI summaries and insights
- **Safe Community** — Anonymous support circles with positive-only reactions
- **Healing Missions** — Gamified daily missions with XP and levels
- **Voice Companion** — Natural voice conversations with emotion detection
- **SOS Support System** — Crisis detection with emergency resources
- **Memory Vault** — Store and resurface positive memories
- **Future Self Chat** — Chat with your future self who achieved your goals
- **Midnight Companion** — Warmer interface and gentler responses at night

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS v4
- Shadcn UI (Radix)
- Framer Motion
- Supabase (Auth + PostgreSQL)
- OpenAI API
- Recharts
- PWA ready

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Fill in your Supabase and OpenAI keys

# Run database migration
# Paste supabase/migrations/001_initial_schema.sql into Supabase SQL Editor

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full Vercel deployment guide.

## Important Disclaimer

SoulSpace is an **AI emotional companion**, not a therapy service. It does not diagnose conditions or replace professional mental health care. Crisis resources (988) are provided when high-risk messages are detected.

## License

Private — All rights reserved.

# SoulSpace Deployment Guide

## Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- An [OpenAI](https://platform.openai.com) API key
- A [Vercel](https://vercel.com) account (recommended)

---

## 1. Supabase Setup

### Create Project
1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Note your **Project URL** and **anon key** from Settings → API

### Run Database Migration
1. Open the SQL Editor in Supabase
2. Paste and run the contents of `supabase/migrations/001_initial_schema.sql`
3. Verify tables were created in the Table Editor

### Configure Auth
1. Go to Authentication → Providers
2. Enable **Email** provider
3. (Optional) Configure email templates under Authentication → Email Templates
4. Set Site URL to your production domain (e.g. `https://soulspace.app`)

### Enable Row Level Security
RLS policies are included in the migration. Verify they're active on all user tables.

---

## 2. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your values:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-only) |
| `OPENAI_API_KEY` | OpenAI API key |
| `NEXT_PUBLIC_APP_URL` | Your app URL |

---

## 3. Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Without Supabase (Demo Mode)
The landing page and UI work without credentials. AI chat falls back to demo responses when `OPENAI_API_KEY` is missing. Auth-protected routes require Supabase.

---

## 4. Vercel Deployment

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deploy

```bash
npm install -g vercel
vercel
```

### Vercel Environment Variables
Add all variables from `.env.example` in:
**Project Settings → Environment Variables**

### Build Settings
- Framework Preset: **Next.js**
- Build Command: `npm run build`
- Output Directory: `.next` (default)

### Post-Deploy
1. Update Supabase Auth Site URL to your Vercel domain
2. Add Vercel domain to Supabase Auth redirect URLs
3. Test signup/login flow

---

## 5. PWA Setup

SoulSpace includes PWA manifest at `/manifest.json`.

### Generate Icons
Replace placeholder icons in `public/icons/`:
- `icon-192.png` (192×192)
- `icon-512.png` (512×512)

Use your brand gradient (#6D5EF5 → #00D4FF).

### Service Worker (Optional)
For offline support, add `next-pwa` or a custom service worker.

---

## 6. Production Checklist

- [ ] Supabase migration applied
- [ ] RLS policies verified
- [ ] Environment variables set in Vercel
- [ ] OpenAI API key with usage limits
- [ ] Supabase auth redirect URLs configured
- [ ] Custom domain configured
- [ ] PWA icons generated
- [ ] Crisis resources reviewed for your region
- [ ] Privacy policy and terms of service added
- [ ] Rate limiting on API routes (recommended)

---

## 7. Architecture Overview

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── (auth)/               # Login & signup
│   ├── app/                  # Protected dashboard & features
│   └── api/                  # API routes
│       ├── ai/chat/          # AI companion
│       ├── mood/             # Mood tracking
│       ├── journal/          # AI journal
│       ├── memories/         # Memory vault
│       └── community/        # Community posts
├── components/
│   ├── ui/                   # Shadcn-style components
│   ├── landing/              # Landing page sections
│   ├── app/                  # App shell
│   └── effects/              # Particles & animations
├── lib/
│   ├── ai/                   # Prompts, engine, OpenAI
│   ├── supabase/             # Auth & database clients
│   └── constants.ts          # Design tokens & config
└── types/                    # TypeScript types

supabase/
└── migrations/               # Database schema
```

---

## 8. Monetization Setup

Premium features are gated by `subscription_tier` on the `profiles` table.

To enable payments:
1. Integrate [Stripe](https://stripe.com) or [Lemon Squeezy](https://lemonsqueezy.com)
2. Create webhook to update `profiles.subscription_tier`
3. Gate voice, future self, and unlimited chats in API routes

---

## Support

SoulSpace is an AI emotional companion, **not a therapy service**. Ensure crisis resources (988) are visible and accurate for your users' regions.

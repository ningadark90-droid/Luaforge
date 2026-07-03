# LuaForge — Roadmap Website (PRD)

## Original Problem Statement
> "Make a road map for a project i am doing called LuaForge and development started in 2024 and it's based of roblox studio and it's for like making easy games for publishing on steam and you don't need coding experience"

## User Choices (verbatim from ask_human)
- Deliverable: **Visual roadmap webpage**
- Timeline scope: **Custom range** (2024 start → 2026 prototype → 2027–2028 Steam launch)
- Detail level: **Detailed** (features, tech stack, KPIs, risks per phase)
- Current status: **Prototype**
- Features to highlight: **Everything** (no-code visual scripting, studio-style editor, Steam publishing, marketplace, AI helpers, multiplayer, templates, monetization)

## Product Vision
A single-page, scroll-driven, dark-theme roadmap site for **LuaForge** — a no-code, Roblox-Studio-inspired game engine that publishes games to Steam. The site tells the story from 2024 concept → 2026 prototype (present) → 2027 Steam beta → 2028 v1.0 launch.

## Personas
1. **Non-coder creators** (13+): kids, artists, hobbyists — want to build games without programming.
2. **Indie devs**: fast prototypers seeking a Steam-friendly no-code path.
3. **Investors / press**: evaluating traction, roadmap credibility, and timeline.

## Architecture
- **Frontend only** — React 19 + Tailwind + Framer Motion + lucide-react
- Static data source: `src/data/roadmap.js` (phases, pillars, stats)
- No backend/DB required; waitlist persists to `localStorage`
- Fonts: Cabinet Grotesk (headings), Satoshi (body), JetBrains Mono (data)
- Palette: `#0A0A0B` bg, `#121214` surface, accent `#007AFF`, danger `#FF3B30`

## Sections Implemented
- Sticky glass Nav with Waitlist CTA
- Hero (headline, ticker, 4-column meta strip, outline-text marquee)
- Kinetic marquee band
- **Timeline** (5 phases: Foundation 2024, Editor 2025, Prototype 2026 [current], Steam Beta 2026–27, Global Launch 2027–28) — each phase has status pill, animated progress bar, feature list, tech stack tags, KPI grid, risk list, giant year numeral
- **Pillars** (8 product pillars with lucide icons: Visual Scripting, Studio Editor, Steam Publish, AI Copilot, Marketplace, Multiplayer, Templates/Academy, Monetization)
- **Vision** (mission block, dual visual showcase cards, global stats strip)
- **Waitlist** (email capture, localStorage save, success/error states)
- **Footer** (big outline wordmark, 4-column links, live build indicator)

## What's Been Implemented (2026-01)
- ✅ Full static roadmap site — 6 phases (Foundation → Editor → Private Testing → Public Testing → Steam Beta → 1.0), 8 pillars, mission, footer
- ✅ Scroll-driven vertical progress line + animated phase entrance + progress bars
- ✅ Downloadable `LuaForge-Roadmap.md` (served from `/public`) with Hero + Nav download buttons
- ✅ Platform strip in hero: **Coming to macOS · Linux (Tux) · Windows**
- ✅ Discord invite (`discord.gg/xJPahTQ4c`) wired into Waitlist button + Footer link
- ✅ **Real waitlist backend** — `POST /api/waitlist` persists to MongoDB (`waitlist` collection)
  - Deduplication by email (returns `already_registered: true` on repeat)
  - Optional Resend integration for **welcome email to signup + notification email to owner**
  - Emails are best-effort; DB write always succeeds so no lead is lost
  - `GET /api/waitlist/count` for internal use
- ✅ Frontend Waitlist form POSTs to real backend with loading/error/success states

## Prioritized Backlog

### P1
- Real backend for waitlist (FastAPI + Mongo) with email confirm
- Devlog / blog section pulling MDX posts
- Individual phase deep-dive pages (`/phase/:id`)

### P2
- Locale switching (EN, ES, PT-BR)
- Discord/Twitter live embed showing latest updates
- Interactive editor demo (embedded iframe of prototype)
- Public alpha screenshot gallery

### P3
- Investor deck download (gated)
- OpenGraph share image per phase
- Analytics (PostHog / Plausible)

## Next Action Items
1. Decide if waitlist should hit a real backend (currently client-only)
2. Add a hero video / editor screen recording once the prototype has recordable footage
3. Wire real social/community links in the footer

## Notes
- No 3rd-party integrations, no LLM keys, no auth used in this build
- Waitlist submissions currently stored to `localStorage` only (client-side)

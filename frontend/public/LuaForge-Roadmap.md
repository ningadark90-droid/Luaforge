# LuaForge — Development Roadmap

> **A no-code, Roblox-Studio-inspired game engine — for making games you publish to Steam.**
> Started 2024 · Editor in development (2025 – 2026, 45%) · LuaForge v1.0 in 2028

---

## Mission

Roblox Studio proved that ordinary people — kids, artists, teachers,
hobbyists — can build great games when the tools are friendly.
**But Roblox games stay on Roblox.**

LuaForge takes that same feeling of creative freedom, keeps the Lua-powered
flexibility, and points it at the biggest PC games store in the world:
**Steam**.

- **For:** Non-coders & indie creators (ages 13 → 99)
- **Vibe:** Roblox Studio × Steamworks
- **Promise:** Drag. Drop. Wire. Ship.

---

## Snapshot

| Started | Status | Phases | LuaForge v1.0 |
| :------ | :----- | :----- | :------------ |
| 2024    | In Development (v0.4) | 6 | 2028 |

---

## Roadmap Overview

| # | Phase | Period | Status |
| :-: | :---- | :----- | :----- |
| 01 | Foundation | Q1 – Q4 2024 | ✅ Complete |
| 02 | Editor & Visual Scripting — *You Are Here* | Q1 2025 – Mid 2026 | 🔵 In Progress (45%) |
| 03 | Private Testing | Q3 – Q4 2026 | ⚪ Planned |
| 04 | Public Testing | Q1 – Q2 2027 | ⚪ Planned |
| 05 | Beta & Steam Pipeline | Q3 – Q4 2027 | ⚪ Planned |
| 06 | Global 1.0 Launch | 2028 | ⚪ Planned |

---

## Phase 01 — Foundation

**Period:** Q1 – Q4 2024 · **Status:** Complete · **Progress:** 100%

LuaForge was born. We defined the vision — a no-code, Roblox-Studio-inspired
engine for shipping games to Steam — and built the technical foundation.

### Features Shipped
1. Product vision & pitch deck drafted
2. Competitive teardown (Roblox Studio, GDevelop, Godot, Construct)
3. Rendering pipeline research (OpenGL vs. Vulkan vs. WebGPU)
4. Core engine skeleton: entity system, scene graph, asset loader
5. Internal Lua sandbox spike (Lua 5.4 + LuaJIT eval)
6. First "hello cube" scene rendered in editor shell

### Stack
`C++20` · `Lua 5.4` · `OpenGL 4.6` · `CMake` · `Dear ImGui`

### KPIs & Goals
| Metric | Value |
| :----- | :---- |
| Engine boot time | < 1.2s |
| Test scenes built | 12 |
| Team size | 1 dev |

### Risks & Open Questions
- Solo-dev bandwidth vs. engine scope
- Choosing a rendering API that scales to Steam-class titles

---

## Phase 02 — Editor & Visual Scripting (You Are Here)

**Period:** Q1 2025 – Mid 2026 · **Status:** In Progress · **Progress:** 45%

This is where LuaForge lives right now. The editor shell is up, the
node-graph runtime works, and we're wiring the visual scripting language
into a real creative tool. Roughly half the pillars for this phase are
shipped — the rest are actively being built and internally tested.

### Features (shipped + in-progress)
1. Docked, multi-viewport editor (Scene, Hierarchy, Inspector, Console) — **done**
2. Drag-and-drop primitive & prefab placement — **done**
3. Visual scripting graph (event → condition → action) — **core done, expanding node library**
4. Live "Play in Editor" with hot-reload of scripts — **in progress**
5. Undo/redo history with 500-step buffer — planned
6. Project templates: Obby, FPS, Tycoon, Racing, 2D Platformer — **2 of 5 shipped**

### Stack
`C++20` · `Qt 6` · `Node-graph runtime` · `Lua bindings` · `SQLite`

### KPIs & Goals
| Metric | Value |
| :----- | :---- |
| Phase progress | 45% |
| Editor cold start | 1.8s |
| Nodes shipped | 40+ / 80 |
| Templates ready | 2 / 5 |

### Risks & Open Questions
- Node-graph performance on 5k+ node projects
- UX complexity creep — keeping it beginner-friendly
- Solo-dev velocity vs. remaining scope before testing opens

---

## Phase 03 — Private Testing

**Period:** Q3 – Q4 2026 · **Status:** Planned · **Progress:** 0%

Once the editor is production-ready, LuaForge enters private testing. A
hand-picked circle of ~50 creators will stress-test the editor behind
closed doors, the AI copilot will draft nodes from plain English, and
we'll polish every rough edge before opening the gates.

### Planned Features
1. Private testing with ~50 creators (Discord invite-only)
2. AI Copilot — generates node graphs, textures & scripts from plain English
3. AI asset generator for props, skyboxes & sound FX
4. Cloud project sync + version history
5. In-editor tutorial track (30-minute onboarding)
6. Bug/telemetry pipeline (Sentry + custom crash reporter)

### Stack
`Emergent LLM (GPT-5.2)` · `Gemini Nano Banana` · `PostgreSQL` · `S3` · `React (web console)`

### KPIs & Goals
| Metric | Target |
| :----- | :----- |
| Private testers | 50 |
| Games built | 100+ |
| Time-to-first-scene | < 10 min |
| AI copilot acceptance | 60%+ |

### Risks & Open Questions
- LLM latency spikes hurting the "instant feedback" loop
- Private testers outrunning available templates
- Scope discipline — resisting feature bloat pre-beta

---

## Phase 04 — Public Testing

**Period:** Q1 – Q2 2027 · **Status:** Planned · **Progress:** 0%

Doors open. Anyone can sign up, download the editor, and start building —
no invite required.

### Planned Features
1. Public sign-ups (no invite gate)
2. Free forever tier + Creator Pro paid plan
3. Public bug tracker + weekly patch cadence
4. Community-run Discord support channels
5. Live-ops dashboard for editor telemetry
6. First LuaForge Showcase event (creator demo day)
7. Feature-request voting board

### Stack
`PostHog` · `Sentry` · `Cloudflare` · `Discord API`

### KPIs & Goals
| Metric | Target |
| :----- | :----- |
| Public sign-ups | 10,000+ |
| Weekly active creators | 3,000 |
| Median session length | 38 min |
| Bug SLA (P0 fix) | < 48h |

### Risks & Open Questions
- Support load spike from open sign-ups
- Server scaling under unpredictable traffic
- Community moderation at day-one scale

---

## Phase 05 — Beta & Steam Pipeline

**Period:** Q3 – Q4 2027 · **Status:** Planned · **Progress:** 0%

The headline promise of LuaForge — *"you built a game, now ship it to
Steam"* — comes online.

### Planned Features
1. One-click Steam build: SteamPipe upload, depots, launch config
2. Steamworks integration: achievements, leaderboards, Workshop
3. Windows / macOS / Linux export targets
4. Multiplayer starter kit (netcode + relay servers)
5. Asset marketplace (free + paid, 70/30 rev share to creators)
6. In-editor monetization hooks (Steam DLC & microtxn templates)

### Stack
`Steamworks SDK` · `GameNetworkingSockets` · `AWS GameLift` · `Stripe Connect`

### KPIs & Goals
| Metric | Target |
| :----- | :----- |
| Games published to Steam | 250+ |
| Marketplace SKUs at launch | 1,500 |
| Creator payout ratio | 70% |
| Steam approval rate | > 85% |

### Risks & Open Questions
- Steam Direct approval friction for first-time creators
- Netcode quality on low-end hardware
- Marketplace moderation at scale

---

## Phase 06 — Global 1.0 Launch

**Period:** 2028 · **Status:** Planned · **Progress:** 0%

LuaForge exits beta. A polished, monetized, community-fed engine — the
fastest way for a non-coder to reach a paying Steam audience.

### Planned Features
1. LuaForge 1.0 stable release
2. Console export research spike (Switch 2, Xbox, PS5)
3. LuaForge Academy — free video curriculum & certification
4. Creator Fund: $1M grant program for standout titles
5. Team collaboration (multi-cursor editing, roles, PR reviews)
6. Mobile companion app (project browser, remote playtest)
7. Localized editor: EN, ES, PT-BR, DE, JP, KR, ZH

### Stack
`LuaForge Cloud (self-hosted K8s)` · `Stripe billing` · `Cloudflare CDN` · `PostHog`

### KPIs & Goals
| Metric | Target |
| :----- | :----- |
| Monthly active creators | 100k |
| Titles on Steam | 5,000+ |
| Creator revenue paid out | $5M+ ARR |
| NPS | > 55 |

### Risks & Open Questions
- Platform-fee pressure squeezing creator margins
- Console cert timelines outside our control
- Support load scaling with creator base

---

## The 8 Product Pillars

1. **No-Code Visual Scripting** — Event → Condition → Action nodes. Wire logic like Lego. Under the hood: Lua 5.4 with hot-reload.
2. **Studio-Style Editor** — Docked panels, scene hierarchy, inspector, live preview. Familiar if you've touched Roblox Studio or Unity.
3. **One-Click Steam Publish** — SteamPipe, depots, achievements, Workshop — LuaForge handles the pipeline you never wanted to learn.
4. **AI Copilot** — Describe a mechanic in plain English. LuaForge drafts the node graph, spawns props, and wires the events.
5. **Asset Marketplace** — Free & paid props, sounds, shaders. Creators keep 70%. Every asset drag-drops straight into your scene.
6. **Multiplayer Starter Kits** — Netcode, matchmaking, relay servers pre-wired. Ship co-op or competitive without touching sockets.
7. **Templates & Academy** — Obby, FPS, tycoon, racing, 2D platformer. Free video curriculum. Zero → first Steam page in a weekend.
8. **Built-In Monetization** — DLC, microtransactions, Steam achievements, and creator-side revenue share — configured in the inspector.

---

## Personas

- **Non-coder creators (13+):** kids, artists, teachers, hobbyists — want to build games without programming.
- **Indie devs:** fast prototypers seeking a Steam-friendly no-code path.
- **Investors / press:** evaluating traction, roadmap credibility, and timeline.

---

## Timeline at a Glance

```
2024 ──▶ 2025-mid 2026 ──▶ late 2026 ──▶ early 2027 ──▶ late 2027 ──▶ 2028
  │            │                  │            │             │            │
  │        YOU ARE              Private     Public         Steam        Global
Founded     HERE (Editor 45%)    Testing     Testing        Beta         v1.0
```

---

*© 2024 – 2026 LuaForge · In-development build 0.4.0*

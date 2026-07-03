// LuaForge development roadmap data
// Each phase drives the timeline UI

export const PHASES = [
  {
    id: "phase-1",
    index: "01",
    period: "Q1 – Q4 2024",
    year: "2024",
    title: "Foundation",
    subtitle: "Concept, research & core engine skeleton",
    status: "Complete",
    progress: 100,
    summary:
      "LuaForge was born. We defined the vision — a no-code, Roblox-Studio-inspired engine for shipping games to Steam — and built the technical foundation.",
    features: [
      "Product vision & pitch deck drafted",
      "Competitive teardown (Roblox Studio, GDevelop, Godot, Construct)",
      "Rendering pipeline research (OpenGL vs. Vulkan vs. WebGPU)",
      "Core engine skeleton: entity system, scene graph, asset loader",
      "Internal Lua sandbox spike (Lua 5.4 + LuaJIT eval)",
      "First 'hello cube' scene rendered in editor shell",
    ],
    stack: ["C++20", "Lua 5.4", "OpenGL 4.6", "CMake", "Dear ImGui"],
    kpis: [
      { label: "Engine boot time", value: "< 1.2s" },
      { label: "Test scenes built", value: "12" },
      { label: "Team size", value: "1 dev" },
    ],
    risks: [
      "Solo-dev bandwidth vs. engine scope",
      "Choosing a rendering API that scales to Steam-class titles",
    ],
  },
  {
    id: "phase-2",
    index: "02",
    period: "Q1 2025 – Mid 2026",
    year: "2025 – 2026",
    title: "Editor & Visual Scripting — You Are Here",
    subtitle: "Still building. The Roblox-Studio-style workspace is coming together.",
    status: "In Progress",
    progress: 45,
    summary:
      "This is where LuaForge lives right now. The editor shell is up, the node-graph runtime works, and we're wiring the visual scripting language into a real creative tool. Roughly half the pillars for this phase are shipped — the rest are actively being built and internally tested.",
    features: [
      "Docked, multi-viewport editor (Scene, Hierarchy, Inspector, Console) — done",
      "Drag-and-drop primitive & prefab placement — done",
      "Visual scripting graph (event → condition → action) — core done, expanding node library",
      "Live 'Play in Editor' with hot-reload of scripts — in progress",
      "Undo/redo history with 500-step buffer — planned",
      "Project templates: Obby, FPS, Tycoon, Racing, 2D Platformer — 2 of 5 shipped",
    ],
    stack: ["C++20", "Qt 6", "Node-graph runtime", "Lua bindings", "SQLite"],
    kpis: [
      { label: "Phase progress", value: "45%" },
      { label: "Editor cold start", value: "1.8s" },
      { label: "Nodes shipped", value: "40+ / 80" },
      { label: "Templates ready", value: "2 / 5" },
    ],
    risks: [
      "Node-graph performance on 5k+ node projects",
      "UX complexity creep — keeping it beginner-friendly",
      "Solo-dev velocity vs. remaining scope before testing opens",
    ],
  },
  {
    id: "phase-3",
    index: "03",
    period: "Q3 – Q4 2026",
    year: "Late 2026",
    title: "Private Testing",
    subtitle: "Invite-only creators, closed playtesting, AI copilot polish",
    status: "Planned",
    progress: 0,
    summary:
      "Once the editor is production-ready, LuaForge enters private testing. A hand-picked circle of ~50 creators will stress-test the editor behind closed doors, the AI copilot will draft nodes from plain English, and we'll polish every rough edge before opening the gates.",
    features: [
      "Private testing with ~50 creators (Discord invite-only)",
      "AI Copilot: 'describe it, LuaForge builds it' — generates node graphs, textures & scripts",
      "AI asset generator for props, skyboxes & sound FX",
      "Cloud project sync + version history",
      "In-editor tutorial track (30-minute onboarding)",
      "Bug/telemetry pipeline (Sentry + custom crash reporter)",
    ],
    stack: [
      "Emergent LLM (GPT-5.2)",
      "Gemini Nano Banana",
      "PostgreSQL",
      "S3",
      "React (web console)",
    ],
    kpis: [
      { label: "Target private testers", value: "50" },
      { label: "Target games built", value: "100+" },
      { label: "Target time-to-first-scene", value: "< 10 min" },
      { label: "AI copilot acceptance goal", value: "60%+" },
    ],
    risks: [
      "LLM latency spikes hurting the 'instant feedback' loop",
      "Private testers outrunning available templates",
      "Scope discipline — resisting feature bloat pre-beta",
    ],
  },
  {
    id: "phase-4",
    index: "04",
    period: "Q1 – Q2 2027",
    year: "Early 2027",
    title: "Public Testing",
    subtitle: "Open beta doors, thousands of creators, live editor",
    status: "Planned",
    progress: 0,
    summary:
      "Doors open. Anyone can sign up, download the editor, and start building — no invite required. Public testing is where LuaForge stops being a whisper and starts being a movement.",
    features: [
      "Public sign-ups (no invite gate)",
      "Free forever tier + Creator Pro paid plan",
      "Public bug tracker + weekly patch cadence",
      "Community-run Discord support channels",
      "Live-ops dashboard for editor telemetry",
      "First LuaForge Showcase event (creator demo day)",
      "Feature-request voting board",
    ],
    stack: [
      "PostHog (product analytics)",
      "Sentry (crash reporting)",
      "Cloudflare (edge CDN)",
      "Discord API (community bots)",
    ],
    kpis: [
      { label: "Public sign-ups", value: "10,000+" },
      { label: "Weekly active creators", value: "3,000" },
      { label: "Median session length", value: "38 min" },
      { label: "Bug SLA (P0 fix)", value: "< 48h" },
    ],
    risks: [
      "Support load spike from open sign-ups",
      "Server scaling under unpredictable traffic",
      "Community moderation at day-one scale",
    ],
  },
  {
    id: "phase-5",
    index: "05",
    period: "Q3 – Q4 2027",
    year: "Late 2027",
    title: "Beta & Steam Pipeline",
    subtitle: "One-click publishing to the world's biggest PC store",
    status: "Planned",
    progress: 0,
    summary:
      "The headline promise of LuaForge — 'you built a game, now ship it to Steam' — comes online. The Steam publishing pipeline goes live for every public tester.",
    features: [
      "One-click Steam build: SteamPipe upload, depots, launch config",
      "Steamworks integration: achievements, leaderboards, Workshop",
      "Windows / macOS / Linux export targets",
      "Multiplayer starter kit (netcode + relay servers)",
      "Asset marketplace (free + paid, 70/30 rev share to creators)",
      "In-editor monetization hooks (Steam DLC & microtxn templates)",
    ],
    stack: [
      "Steamworks SDK",
      "GameNetworkingSockets",
      "AWS GameLift",
      "Stripe Connect (marketplace payouts)",
    ],
    kpis: [
      { label: "Games published to Steam", value: "250+" },
      { label: "Marketplace SKUs at launch", value: "1,500" },
      { label: "Creator payout ratio", value: "70%" },
      { label: "Steam approval rate", value: "> 85%" },
    ],
    risks: [
      "Steam Direct approval friction for first-time creators",
      "Netcode quality on low-end hardware",
      "Marketplace moderation at scale",
    ],
  },
  {
    id: "phase-6",
    index: "06",
    period: "2028",
    year: "2028",
    title: "Global 1.0 Launch",
    subtitle: "LuaForge goes public. Anyone can ship a Steam game.",
    status: "Planned",
    progress: 0,
    summary:
      "LuaForge exits beta. A polished, monetized, community-fed engine — the fastest way for a non-coder to reach a paying Steam audience.",
    features: [
      "LuaForge 1.0 stable release",
      "Console export research spike (Switch 2, Xbox, PS5)",
      "LuaForge Academy — free video curriculum & certification",
      "Creator Fund: $1M grant program for standout titles",
      "Team collaboration (multi-cursor editing, roles, PR reviews)",
      "Mobile companion app (project browser, remote playtest)",
      "Localized editor: EN, ES, PT-BR, DE, JP, KR, ZH",
    ],
    stack: [
      "LuaForge Cloud (self-hosted K8s)",
      "Stripe billing",
      "CDN (Cloudflare)",
      "Analytics (PostHog)",
    ],
    kpis: [
      { label: "Monthly active creators", value: "100k target" },
      { label: "Titles on Steam", value: "5,000+" },
      { label: "Creator revenue paid out", value: "$5M+ ARR" },
      { label: "NPS", value: "> 55" },
    ],
    risks: [
      "Platform-fee pressure squeezing creator margins",
      "Console cert timelines outside our control",
      "Support load scaling with creator base",
    ],
  },
];

export const PILLARS = [
  {
    icon: "MousePointerClick",
    title: "No-Code Visual Scripting",
    body: "Event → Condition → Action nodes. Wire logic like Lego. Under the hood: Lua 5.4 with hot-reload.",
  },
  {
    icon: "LayoutDashboard",
    title: "Studio-Style Editor",
    body: "Docked panels, scene hierarchy, inspector, live preview. Familiar if you've touched Roblox Studio or Unity.",
  },
  {
    icon: "Rocket",
    title: "One-Click Steam Publish",
    body: "SteamPipe, depots, achievements, Workshop — LuaForge handles the pipeline you never wanted to learn.",
  },
  {
    icon: "Sparkles",
    title: "AI Copilot",
    body: "Describe a mechanic in plain English. LuaForge drafts the node graph, spawns props, and wires the events.",
  },
  {
    icon: "Boxes",
    title: "Asset Marketplace",
    body: "Free & paid props, sounds, shaders. Creators keep 70%. Every asset drag-drops straight into your scene.",
  },
  {
    icon: "Users",
    title: "Multiplayer Starter Kits",
    body: "Netcode, matchmaking, relay servers pre-wired. Ship co-op or competitive without touching sockets.",
  },
  {
    icon: "GraduationCap",
    title: "Templates & Academy",
    body: "Obby, FPS, tycoon, racing, 2D platformer. Free video curriculum. Zero → first Steam page in a weekend.",
  },
  {
    icon: "Coins",
    title: "Built-In Monetization",
    body: "DLC, microtransactions, Steam achievements, and creator-side revenue share — configured in the inspector.",
  },
];

export const STATS = [
  { value: "6", label: "Development Phases" },
  { value: "45%", label: "Editor Build Progress" },
  { value: "2028", label: "LuaForge v1.0 Release" },
  { value: "2027", label: "Public Testing Opens" },
];

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, CircleDot, Circle, AlertTriangle, Target, Cpu } from "lucide-react";
import { PHASES } from "@/data/roadmap";
import {
  FADE_UP_XL_INITIAL,
  FADE_IN_VIEW,
  VIEWPORT_ONCE_100,
  VIEWPORT_ONCE,
  TRANSITION_EASE_OUT,
  TRANSITION_BAR,
} from "@/lib/motion";

const StatusPill = ({ status }) => {
  const map = {
    Complete: {
      icon: CheckCircle2,
      color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
    },
    "In Progress": {
      icon: CircleDot,
      color: "text-[#007AFF] border-[#007AFF]/40 bg-[#007AFF]/10",
    },
    Planned: {
      icon: Circle,
      color: "text-white/50 border-white/15 bg-white/5",
    },
  };
  const cfg = map[status] || map.Planned;
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 border ${cfg.color}`}
    >
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
};

const PhaseCard = ({ phase }) => {
  return (
    <motion.article
      id={phase.id}
      data-testid={`${phase.id}-card`}
      initial={FADE_UP_XL_INITIAL}
      whileInView={FADE_IN_VIEW}
      viewport={VIEWPORT_ONCE_100}
      transition={TRANSITION_EASE_OUT}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border border-white/10 bg-[#121214] p-6 md:p-10 mb-8"
    >
      {/* Left / sticky meta */}
      <aside className="md:col-span-4 md:sticky md:top-24 self-start">
        <div className="flex items-center justify-between md:block">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
            Phase {phase.index}
          </div>
          <div className="md:mt-3">
            <StatusPill status={phase.status} />
          </div>
        </div>

        <div className="mt-4 font-mono text-xs text-white/50">
          {phase.period}
        </div>
        <h3 className="mt-2 font-heading font-black text-3xl md:text-4xl leading-none tracking-tighter">
          {phase.title}
        </h3>
        <p className="mt-3 text-white/60 leading-relaxed text-sm">
          {phase.subtitle}
        </p>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
            <span>Progress</span>
            <span className="text-white/70">{phase.progress}%</span>
          </div>
          <div className="h-[2px] bg-white/10 relative overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${phase.progress}%` }}
              viewport={VIEWPORT_ONCE}
              transition={TRANSITION_BAR}
              className={`absolute inset-y-0 left-0 ${
                phase.status === "Complete"
                  ? "bg-emerald-400"
                  : phase.status === "In Progress"
                    ? "bg-[#007AFF]"
                    : "bg-white/30"
              }`}
            />
          </div>
        </div>

        {/* Year mega numeral */}
        <div className="mt-8 hidden md:block">
          <div className="font-heading font-black text-white/[0.06] text-[10rem] leading-none tracking-tighter select-none">
            {phase.year.split(" ")[0]}
          </div>
        </div>
      </aside>

      {/* Right / detail */}
      <div className="md:col-span-8 space-y-8">
        <p className="text-white/80 text-base md:text-lg leading-relaxed border-l border-[#007AFF]/60 pl-4">
          {phase.summary}
        </p>

        {/* Features */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-4">
            <span className="w-4 h-px bg-white/30" />
            Features shipped in this phase
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {phase.features.map((f, idx) => (
              <li
                key={`${phase.id}-feat-${f}`}
                className="flex gap-2 text-sm text-white/85 leading-relaxed"
              >
                <span className="font-mono text-[#007AFF] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">
            <Cpu className="w-3 h-3" /> Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {phase.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[11px] border border-white/15 bg-white/[0.03] px-2.5 py-1 text-white/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* KPIs */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">
            <Target className="w-3 h-3" /> KPIs & Goals
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
            {phase.kpis.map((k) => (
              <div key={k.label} className="bg-[#0f0f11] p-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {k.label}
                </div>
                <div className="font-heading font-bold text-lg md:text-xl mt-1">
                  {k.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">
            <AlertTriangle className="w-3 h-3 text-[#FF3B30]" /> Risks & Open Questions
          </div>
          <ul className="space-y-1.5">
            {phase.risks.map((r) => (
              <li
                key={`${phase.id}-risk-${r}`}
                className="text-sm text-white/60 leading-relaxed flex gap-2"
              >
                <span className="text-[#FF3B30]">→</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
};

const Timeline = () => {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      data-testid="timeline-section"
      ref={wrapRef}
      className="relative py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#007AFF] mb-4">
              // Roadmap · 2024 → 2028
            </div>
            <h2 className="font-heading font-black text-4xl md:text-6xl tracking-tighter leading-[0.95] max-w-3xl">
              Six phases from prototype
              <br />
              to LuaForge v1.0 in 2028.
            </h2>
          </div>
          <p className="text-white/60 max-w-md leading-relaxed">
            Each phase below is a working checkpoint — the features shipped, the
            stack we chose, the KPIs we chased, and the risks we&apos;re still
            fighting.
          </p>
        </div>

        {/* Scroll-progress line */}
        <div className="hidden md:block absolute left-6 md:left-12 top-[280px] bottom-32 w-px bg-white/5">
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute inset-0 bg-gradient-to-b from-[#007AFF] via-[#007AFF]/60 to-transparent"
          />
        </div>

        {/* Phases */}
        <div className="relative">
          {PHASES.map((p) => (
            <PhaseCard key={p.id} phase={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;

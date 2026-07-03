import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, ArrowUpRight } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1759210358926-4673cc44d35f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGdyaWQlMjBibHVlcHJpbnQlMjBkYXJrfGVufDB8fHx8MTc4MzAzODc0MHww&ixlib=rb-4.1.0&q=85";

const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen pt-32 pb-24 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      {/* Radial fade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, transparent 0%, #0a0a0b 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-10"
        >
          <span className="w-2 h-2 bg-[#007AFF] rounded-full animate-pulse" />
          <span>LuaForge Roadmap · Est. 2024</span>
          <span className="text-white/20">//</span>
          <span className="text-[#007AFF]">Private Testing · 2026</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading font-black text-5xl sm:text-7xl lg:text-[8rem] leading-[0.9] tracking-tighter max-w-5xl"
        >
          Ship a Steam game.
          <br />
          <span className="text-white/40">Never write</span>{" "}
          <span className="relative inline-block">
            <span className="relative z-10">code.</span>
            <span className="absolute left-0 right-0 bottom-2 h-3 bg-[#007AFF]/40 -z-0" />
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-10 max-w-2xl text-lg md:text-xl text-white/70 leading-relaxed"
        >
          LuaForge is a no-code game engine born in 2024, inspired by Roblox
          Studio, and built to publish playable, sellable, real games to Steam.
          Drag. Drop. Wire. Ship.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="/LuaForge-Roadmap.md"
            download="LuaForge-Roadmap.md"
            data-testid="hero-download-roadmap"
            className="group inline-flex items-center gap-2 bg-white text-black px-5 py-3 text-xs font-mono uppercase tracking-widest hover:bg-white/80 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Roadmap (.md)
          </a>
          <a
            href="#timeline"
            data-testid="hero-view-timeline"
            className="group inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white px-5 py-3 text-xs font-mono uppercase tracking-widest transition-colors"
          >
            View Timeline
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Meta strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 border-t border-b border-white/10 divide-x divide-white/10"
        >
          {[
            { k: "STARTED", v: "2024" },
            { k: "STATUS", v: "Private Testing" },
            { k: "PHASES", v: "5" },
            { k: "LAUNCH", v: "2027" },
          ].map((m) => (
            <div key={m.k} className="px-4 md:px-6 py-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                {m.k}
              </div>
              <div className="font-heading text-2xl md:text-3xl font-bold mt-1">
                {m.v}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-20 flex items-center gap-3 font-mono text-xs text-white/50"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          Scroll to walk the timeline
        </motion.div>
      </div>

      {/* Background outline text */}
      <div className="absolute -bottom-8 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <div className="whitespace-nowrap font-heading font-black text-[16vw] leading-none stroke-text">
          NO-CODE ENGINE · STEAM READY ·
        </div>
      </div>
    </section>
  );
};

export default Hero;

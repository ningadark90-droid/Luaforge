import React from "react";
import { motion } from "framer-motion";
import { STATS } from "@/data/roadmap";
import {
  FADE_UP_INITIAL,
  FADE_UP_LG_INITIAL,
  FADE_IN_VIEW,
  VIEWPORT_ONCE,
  TRANSITION_MED,
  TRANSITION_LONG,
} from "@/lib/motion";

const SCRIPT_IMG =
  "https://images.unsplash.com/photo-1671644315465-08aba45bc314?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwyfHxnYW1lJTIwZW5naW5lJTIwdWklMjBkYXJrfGVufDB8fHx8MTc4MzAzODc0MHww&ixlib=rb-4.1.0&q=85";
const STEAM_IMG =
  "https://images.unsplash.com/photo-1760999366610-f83f4a490fd4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxzdGVhbSUyMGdhbWUlMjBwYyUyMGdhbWluZ3xlbnwwfHx8fDE3ODMwMzg3NDB8MA&ixlib=rb-4.1.0&q=85";

const Vision = () => {
  return (
    <section
      id="vision"
      data-testid="vision-section"
      className="relative py-24 md:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Vision block */}
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#007AFF] mb-4">
              // Mission
            </div>
            <h2 className="font-heading font-black text-4xl md:text-6xl tracking-tighter leading-[0.95]">
              Anyone with an idea
              <br />
              deserves a
              <br />
              <span className="text-[#007AFF]">Steam page.</span>
            </h2>
          </div>

          <div className="md:col-span-7 space-y-6">
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              Roblox Studio proved that ordinary people — kids, artists,
              teachers, hobbyists — can build great games when the tools are
              friendly. But Roblox games stay on Roblox.
            </p>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed">
              LuaForge takes that same feeling of creative freedom, keeps the
              Lua-powered flexibility, and points it at the biggest PC games
              store in the world:{" "}
              <span className="text-white">Steam</span>.
            </p>

            {/* Audience */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 mt-8">
              {[
                { k: "For", v: "Non-coders & Indie Creators" },
                { k: "Age", v: "13 → 99" },
                { k: "Vibe", v: "Roblox Studio × Steamworks" },
              ].map((t) => (
                <div key={t.k} className="bg-[#0f0f11] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    {t.k}
                  </div>
                  <div className="font-heading font-bold text-lg mt-1">
                    {t.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual showcase */}
        <div className="grid md:grid-cols-2 gap-6 mt-20">
          <motion.div
            initial={FADE_UP_LG_INITIAL}
            whileInView={FADE_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={TRANSITION_LONG}
            className="relative overflow-hidden border border-white/10 bg-[#121214] aspect-[4/3]"
          >
            <img
              src={SCRIPT_IMG}
              alt="Visual scripting"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#007AFF] mb-2">
                No-Code Scripting
              </div>
              <div className="font-heading font-bold text-2xl">
                Wire the game with your mouse.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={FADE_UP_LG_INITIAL}
            whileInView={FADE_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative overflow-hidden border border-white/10 bg-[#121214] aspect-[4/3]"
          >
            <img
              src={STEAM_IMG}
              alt="Steam publishing"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#007AFF] mb-2">
                Steam Pipeline
              </div>
              <div className="font-heading font-bold text-2xl">
                One click. One store page. Live.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              data-testid={`stat-${i}`}
              initial={FADE_UP_INITIAL}
              whileInView={FADE_IN_VIEW}
              viewport={VIEWPORT_ONCE}
              transition={{ ...TRANSITION_MED, delay: i * 0.08 }}
              className="bg-[#0a0a0b] p-6 md:p-8"
            >
              <div className="font-heading font-black text-4xl md:text-6xl tracking-tighter">
                {s.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 mt-2">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;

import React from "react";
import { motion } from "framer-motion";
import {
  MousePointerClick,
  LayoutDashboard,
  Rocket,
  Sparkles,
  Boxes,
  Users,
  GraduationCap,
  Coins,
} from "lucide-react";
import { PILLARS } from "@/data/roadmap";

const ICONS = {
  MousePointerClick,
  LayoutDashboard,
  Rocket,
  Sparkles,
  Boxes,
  Users,
  GraduationCap,
  Coins,
};

const Pillars = () => {
  return (
    <section
      id="pillars"
      data-testid="pillars-section"
      className="relative py-24 md:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#007AFF] mb-4">
              // The Product · 8 Pillars
            </div>
            <h2 className="font-heading font-black text-4xl md:text-6xl tracking-tighter leading-[0.95]">
              Everything a
              <br />
              non-coder needs.
              <br />
              <span className="text-white/40">Nothing more.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-white/60 leading-relaxed">
              LuaForge is built around eight product pillars. Each one exists to
              collapse a step of traditional game development — from writing
              logic to shipping to Steam — into something you can drag, drop,
              or describe in a sentence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <motion.div
                key={p.title}
                data-testid={`pillar-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-[#0f0f11] p-6 md:p-8 hover:bg-[#141418] transition-colors group cursor-default"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 border border-white/15 flex items-center justify-center group-hover:border-[#007AFF] group-hover:text-[#007AFF] transition-colors">
                    {Icon && <Icon className="w-4 h-4" />}
                  </div>
                  <span className="font-mono text-[10px] text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl tracking-tight leading-tight mb-3">
                  {p.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {p.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pillars;

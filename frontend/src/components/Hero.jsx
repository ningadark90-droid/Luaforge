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

        {/* Platform strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          data-testid="hero-platforms"
          className="mt-8 inline-flex items-center gap-3 border border-white/10 bg-white/[0.02] backdrop-blur px-4 py-2.5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#007AFF]">
            Coming to
          </span>
          <span className="w-px h-4 bg-white/15" />
          <span
            data-testid="platform-macos"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/85"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            macOS
          </span>
          <span
            data-testid="platform-linux"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/85"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
              <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.988.988 0 00-.11.107c-.279.334-.483.673-.75.981-.252.283-.598.5-.95.7-.353.2-.72.398-1.014.7-.15.145-.263.335-.286.575-.011.11.028.235.086.335.213.336.517.34.809.417.583.196 1.245.61 1.717 1.052.264.246.494.487.729.674.235.187.499.36.849.427.68.137 1.155-.166 1.508-.577.353-.411.579-.968.679-1.522.099-.554-.036-1.144-.283-1.65.107-.146.238-.386.379-.575.191-.245.408-.436.588-.436.026 0 .049.001.06.007.15.081.313.148.484.148.108 0 .215-.022.317-.06.267-.099.507-.317.755-.457.286-.171.577-.313.892-.313.216 0 .43.075.646.243.317.246.582.516.816.741.235.225.44.406.641.502.242.113.436.187.632.152.196-.035.36-.15.559-.354.397-.408.61-.85.822-1.183.212-.334.395-.598.55-.699.155-.1.259-.106.409-.05.15.056.28.264.398.469.117.204.203.44.207.667a.999.999 0 00.135.451c.099.157.239.297.359.335.235.077.435.078.593.041.157-.036.276-.116.34-.222.13-.211.086-.455-.076-.647-.163-.192-.354-.298-.522-.489-.168-.192-.311-.472-.311-.879 0-.407.155-.752.436-1.116.28-.365.685-.75 1.24-1.16-.076-.19-.19-.408-.29-.616-.099-.208-.184-.406-.219-.62-.052-.329-.108-.665-.132-.965-.024-.3-.021-.552.011-.746.038-.235.086-.559-.014-.816-.101-.257-.365-.502-.647-.549-.283-.048-.514.099-.652.32-.138.222-.184.487-.184.75 0 .263.045.522.109.789.064.267.148.542.208.824.06.281.096.568.083.833-.013.264-.076.5-.163.664-.087.166-.145.24-.245.24-.146 0-.246-.084-.318-.226-.072-.142-.111-.36-.111-.616 0-.256-.006-.545-.03-.834-.024-.29-.06-.586-.087-.879-.026-.293-.036-.583.017-.83.053-.246.171-.451.375-.586.204-.135.494-.199.895-.14.155-.35.281-.75.35-1.162.07-.412.077-.856.023-1.276-.108-.84-.482-1.632-1.019-2.203-.535-.572-1.23-.925-1.949-.925-.056 0-.113.002-.17.007-.156.014-.31.038-.462.07-.155-.29-.335-.554-.531-.79-.395-.474-.851-.874-1.322-1.147-.472-.273-.958-.418-1.409-.418-.045 0-.09.001-.135.005z" />
            </svg>
            Linux
          </span>
          <span
            data-testid="platform-windows"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/85"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.851" />
            </svg>
            Windows
          </span>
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
            { k: "PHASES", v: "6" },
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

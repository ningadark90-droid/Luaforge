import React from "react";

const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-white/10 py-14"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Big outline mark */}
        <div className="overflow-hidden select-none pointer-events-none mb-10">
          <div className="font-heading font-black text-[18vw] leading-[0.85] stroke-text tracking-tighter">
            LUAFORGE
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-xs">
          <div>
            <div className="text-white/40 uppercase tracking-[0.2em] mb-3">
              Product
            </div>
            <ul className="space-y-2 text-white/70">
              <li>Editor</li>
              <li>Visual Scripting</li>
              <li>AI Copilot</li>
              <li>Steam Pipeline</li>
            </ul>
          </div>
          <div>
            <div className="text-white/40 uppercase tracking-[0.2em] mb-3">
              Roadmap
            </div>
            <ul className="space-y-2 text-white/70">
              <li>2024 · Foundation</li>
              <li>2025 – 2026 · Editor (You Are Here)</li>
              <li>Late 2026 · Private Testing</li>
              <li>Early 2027 · Public Testing</li>
              <li>Mid 2027 · Steam Beta</li>
              <li>Late 2027 · v1.0 Launch</li>
            </ul>
          </div>
          <div>
            <div className="text-white/40 uppercase tracking-[0.2em] mb-3">
              Community
            </div>
            <ul className="space-y-2 text-white/70">
              <li>
                <a
                  href="https://discord.gg/xJPahTQ4c"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-discord-link"
                  className="hover:text-white transition-colors"
                >
                  Discord
                </a>
              </li>
              <li>Devlog</li>
            </ul>
          </div>
          <div>
            <div className="text-white/40 uppercase tracking-[0.2em] mb-3">
              About
            </div>
            <ul className="space-y-2 text-white/70">
              <li>Mission</li>
              <li>Team</li>
              <li>Press Kit</li>
              <li>Careers</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          <div>© 2024 – 2026 LuaForge · All Rights Reserved</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#007AFF] animate-pulse rounded-full" />
            Build 0.4.0 · In Development
            <span className="blink">_</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

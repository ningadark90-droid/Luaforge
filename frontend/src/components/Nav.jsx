import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Download } from "lucide-react";

const Nav = () => {
  return (
    <header
      data-testid="site-nav"
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-black/60 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="flex items-center gap-2 group"
        >
          <div className="w-6 h-6 relative">
            <div className="absolute inset-0 border border-white/40 rotate-45" />
            <div className="absolute inset-1 bg-[#007AFF]" />
          </div>
          <span className="font-heading font-black text-lg tracking-tighter">
            LUAFORGE
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-white/40 border border-white/15 px-1.5 py-0.5 ml-1">
            v0.6 · PRIVATE TESTING
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          <a href="#timeline" data-testid="nav-timeline" className="hover:text-white transition-colors">
            Timeline
          </a>
          <a href="#pillars" data-testid="nav-pillars" className="hover:text-white transition-colors">
            Pillars
          </a>
          <a href="#vision" data-testid="nav-vision" className="hover:text-white transition-colors">
            Vision
          </a>
          <a href="#waitlist" data-testid="nav-waitlist" className="hover:text-white transition-colors">
            Waitlist
          </a>
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/LuaForge-Roadmap.md"
            download="LuaForge-Roadmap.md"
            data-testid="nav-download"
            className="group inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white px-3 py-2 text-xs font-mono uppercase tracking-widest transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download .md
          </a>
          <a
            href="#waitlist"
            data-testid="nav-cta"
            className="group inline-flex items-center gap-2 bg-white text-black px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-white/80 transition-colors"
          >
            Join Waitlist
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
        <button
          data-testid="nav-menu-mobile"
          className="sm:hidden text-white/80"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Nav;

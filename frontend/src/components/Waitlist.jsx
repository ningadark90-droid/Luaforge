import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const Waitlist = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | success | error

  const onSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    // No backend — this is a static roadmap. Persist to localStorage for now.
    try {
      const existing = JSON.parse(
        localStorage.getItem("luaforge_waitlist") || "[]",
      );
      existing.push({ email, at: new Date().toISOString() });
      localStorage.setItem("luaforge_waitlist", JSON.stringify(existing));
    } catch (error) {
      // localStorage can throw (quota exceeded, disabled cookies, private mode).
      // Log the failure so it's debuggable, but still surface success below since
      // the signup intent is what matters for this static roadmap.
      console.error("Waitlist localStorage persistence failed:", error);
    }
    setState("success");
  };

  return (
    <section
      id="waitlist"
      data-testid="waitlist-section"
      className="relative py-24 md:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#007AFF] mb-6">
          // Closed Alpha · Public Beta 2026
        </div>
        <h2 className="font-heading font-black text-4xl md:text-6xl tracking-tighter leading-[0.95]">
          Get on the list.
          <br />
          <span className="text-white/40">Ship first.</span>
        </h2>
        <p className="mt-6 text-white/60 max-w-xl mx-auto leading-relaxed">
          We invite creators from the waitlist into every new alpha wave.
          Drop your email — first come, first shipped.
        </p>

        {state !== "success" ? (
          <form
            onSubmit={onSubmit}
            data-testid="waitlist-form"
            className="mt-10 flex flex-col sm:flex-row items-stretch gap-2 max-w-xl mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "error") setState("idle");
              }}
              placeholder="you@makinggames.com"
              data-testid="waitlist-email-input"
              className="flex-1 bg-transparent border border-white/15 text-white placeholder-white/30 px-4 py-3 font-mono text-sm focus:border-[#007AFF] transition-colors"
            />
            <button
              type="submit"
              data-testid="waitlist-submit-button"
              className="group inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-white/80 transition-colors"
            >
              Join Waitlist
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        ) : (
          <div
            data-testid="waitlist-success"
            className="mt-10 inline-flex items-center gap-3 border border-emerald-400/40 bg-emerald-400/5 px-6 py-3 font-mono text-sm text-emerald-300"
          >
            <CheckCircle2 className="w-4 h-4" />
            You&apos;re on the list. See you in the editor.
          </div>
        )}

        {state === "error" && (
          <div
            data-testid="waitlist-error"
            className="mt-3 font-mono text-xs text-[#FF3B30]"
          >
            Please enter a valid email.
          </div>
        )}

        <div className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
          No spam. Only build updates & alpha invites.
        </div>
      </div>
    </section>
  );
};

export default Waitlist;

import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Waitlist = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setState("error");
      setMessage("Please enter a valid email.");
      return;
    }

    setState("submitting");
    try {
      const { data } = await axios.post(`${API}/waitlist`, { email: clean });
      // Keep a local echo too — nice-to-have for repeat visitors.
      try {
        const existing = JSON.parse(
          localStorage.getItem("luaforge_waitlist") || "[]",
        );
        existing.push({ email: clean, at: new Date().toISOString() });
        localStorage.setItem("luaforge_waitlist", JSON.stringify(existing));
      } catch (storageErr) {
        console.error("Waitlist localStorage persistence failed:", storageErr);
      }
      setMessage(
        data.already_registered
          ? "You're already on the list. We'll be in touch."
          : "You're on the list. See you in the editor.",
      );
      setState("success");
    } catch (error) {
      console.error("Waitlist submit failed:", error);
      setMessage(
        error?.response?.data?.detail ||
          "Something went wrong. Please try again in a moment.",
      );
      setState("error");
    }
  };

  const submitting = state === "submitting";

  return (
    <section
      id="waitlist"
      data-testid="waitlist-section"
      className="relative py-24 md:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#007AFF] mb-6">
          // Private Testing · Public Launch 2028
        </div>
        <h2 className="font-heading font-black text-4xl md:text-6xl tracking-tighter leading-[0.95]">
          Get on the list.
          <br />
          <span className="text-white/40">Ship first.</span>
        </h2>
        <p className="mt-6 text-white/60 max-w-xl mx-auto leading-relaxed">
          We invite creators from the waitlist into every new testing wave.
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
                if (state === "error") {
                  setState("idle");
                  setMessage("");
                }
              }}
              placeholder="you@makinggames.com"
              disabled={submitting}
              data-testid="waitlist-email-input"
              className="flex-1 bg-transparent border border-white/15 text-white placeholder-white/30 px-4 py-3 font-mono text-sm focus:border-[#007AFF] transition-colors disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={submitting}
              data-testid="waitlist-submit-button"
              className="group inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-white/80 transition-colors disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending
                </>
              ) : (
                <>
                  Join Waitlist
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div
            data-testid="waitlist-success"
            className="mt-10 inline-flex items-center gap-3 border border-emerald-400/40 bg-emerald-400/5 px-6 py-3 font-mono text-sm text-emerald-300"
          >
            <CheckCircle2 className="w-4 h-4" />
            {message || "You're on the list. See you in the editor."}
          </div>
        )}

        {state === "error" && (
          <div
            data-testid="waitlist-error"
            className="mt-3 font-mono text-xs text-[#FF3B30]"
          >
            {message || "Please enter a valid email."}
          </div>
        )}

        <div className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
          No spam. Only build updates & test invites.
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-white/15" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            Or hang out in the community
          </span>
          <div className="h-px w-10 bg-white/15" />
        </div>

        <a
          href="https://discord.gg/xJPahTQ4c"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="waitlist-discord-link"
          className="mt-4 inline-flex items-center gap-2 border border-[#5865F2]/60 bg-[#5865F2]/10 text-white px-5 py-3 font-mono text-xs uppercase tracking-widest hover:bg-[#5865F2]/25 transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.317 4.369A19.79 19.79 0 0016.558 3.2a.075.075 0 00-.079.037c-.34.607-.719 1.4-.984 2.023a18.31 18.31 0 00-5.489 0 12.68 12.68 0 00-.997-2.023.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.056 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.105 13.098 13.098 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 01.078.009c.12.099.246.198.373.292a.077.077 0 01-.006.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.106c.36.699.772 1.363 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.947 2.419-2.157 2.419z" />
          </svg>
          Join the Discord
        </a>
      </div>
    </section>
  );
};

export default Waitlist;

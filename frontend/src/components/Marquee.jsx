import React from "react";

const items = [
  "NO-CODE",
  "ROBLOX-STUDIO INSPIRED",
  "LUA POWERED",
  "STEAM READY",
  "AI COPILOT",
  "ONE-CLICK PUBLISH",
  "INDIE-FRIENDLY",
  "MULTIPLAYER STARTER KITS",
];

const Marquee = () => {
  const row = [...items, ...items, ...items];
  return (
    <div
      data-testid="marquee"
      className="relative border-y border-white/10 py-6 overflow-hidden bg-[#0a0a0b]"
    >
      <div className="flex animate-marquee whitespace-nowrap font-heading font-black text-3xl md:text-5xl tracking-tighter">
        {row.map((item, i) => (
          <span key={i} className="mx-6 flex items-center gap-6">
            {item}
            <span className="text-[#007AFF]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

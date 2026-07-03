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
  // Duplicate the strip 3× so the CSS `translateX(-50%)` loop appears seamless.
  // Keys combine the item text with its lane index (a/b/c) so React can still
  // stably identify each node without relying on array position.
  const lanes = ["a", "b", "c"];
  return (
    <div
      data-testid="marquee"
      className="relative border-y border-white/10 py-6 overflow-hidden bg-[#0a0a0b]"
    >
      <div className="flex animate-marquee whitespace-nowrap font-heading font-black text-3xl md:text-5xl tracking-tighter">
        {lanes.flatMap((lane) =>
          items.map((item) => (
            <span
              key={`${lane}-${item}`}
              className="mx-6 flex items-center gap-6"
            >
              {item}
              <span className="text-[#007AFF]">◆</span>
            </span>
          )),
        )}
      </div>
    </div>
  );
};

export default Marquee;

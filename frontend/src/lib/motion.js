// Shared framer-motion animation configs.
// Extracted to module scope so they aren't reallocated on every render,
// which prevents unnecessary re-renders in motion components.

export const FADE_UP_INITIAL = { opacity: 0, y: 20 };
export const FADE_UP_LG_INITIAL = { opacity: 0, y: 30 };
export const FADE_UP_XL_INITIAL = { opacity: 0, y: 40 };
export const FADE_IN_VIEW = { opacity: 1, y: 0 };

export const VIEWPORT_ONCE = { once: true };
export const VIEWPORT_ONCE_50 = { once: true, margin: "-50px" };
export const VIEWPORT_ONCE_100 = { once: true, margin: "-100px" };

export const TRANSITION_MED = { duration: 0.5 };
export const TRANSITION_LONG = { duration: 0.7 };
export const TRANSITION_EASE_OUT = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};
export const TRANSITION_BAR = { duration: 1.2, delay: 0.2, ease: "easeOut" };

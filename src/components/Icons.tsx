// Hand-drawn icon set for this site: 24px grid, 1.6 stroke, round joins.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const Svg = ({ size = 20, children, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    {children}
  </svg>
);

/** Arrow that leaves its corner: a short tail and an open head. */
export const ArrowOut = (p: P) => (
  <Svg {...p}>
    <path d="M7 17 16.5 7.5" />
    <path d="M9.5 7H17v7.5" />
  </Svg>
);
export const ArrowRight = (p: P) => (
  <Svg {...p}>
    <path d="M4 12h15" />
    <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
  </Svg>
);
/** Tick drawn as a single brush stroke. */
export const Tick = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 12.8c2 1.4 3.4 2.9 4.6 4.7C11.6 12.4 15 8.3 19.5 5.5" />
  </Svg>
);
/** Envelope whose flap is open, with a spark: a message ready to send. */
export const Envelope = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="m3.5 8.5 8.5 6 8.5-6" />
    <path d="M18 2.5v2.5M16.8 3.7h2.5" />
  </Svg>
);
export const Moon = (p: P) => (
  <Svg {...p}>
    <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" />
    <path d="M17 4v3M15.5 5.5h3" />
  </Svg>
);
export const Sun = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Svg>
);
export const SoundOn = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </Svg>
);
export const SoundOff = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="m16 9.5 5 5M21 9.5l-5 5" />
  </Svg>
);
/** Code brackets around a branching commit line. */
export const CodeBranch = (p: P) => (
  <Svg {...p}>
    <path d="M7.5 7 3 12l4.5 5M16.5 7 21 12l-4.5 5" />
    <circle cx="12" cy="8" r="1.4" />
    <circle cx="12" cy="16" r="1.4" />
    <path d="M12 9.4v5.2" />
  </Svg>
);
/** Speech-bubble card with "in": a professional profile. */
export const ProfileCard = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="3.5" width="18" height="15" rx="3" />
    <path d="M7.5 10v5M7.5 7.5v.01M11 15v-5M11 12.3c0-1.3 1-2.3 2.2-2.3s2.3 1 2.3 2.3V15" />
    <path d="m8 18.5-1.5 2.5 4-2.5" />
  </Svg>
);

/* Skill group marks. */
export const Window = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 8.5h18M6 6.25h.01M8.5 6.25h.01M9 12.5 7 14.5l2 2M15 12.5l2 2-2 2M13 12l-2 5" />
  </Svg>
);
export const Servers = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="4" width="17" height="6.5" rx="2" />
    <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" />
    <path d="M7 7.25h.01M7 16.75h.01M11 7.25h6M11 16.75h6" />
  </Svg>
);
export const Database = (p: P) => (
  <Svg {...p}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
    <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
  </Svg>
);
/** Three linked neurons. */
export const Neurons = (p: P) => (
  <Svg {...p}>
    <circle cx="5.5" cy="7" r="2.2" />
    <circle cx="5.5" cy="17" r="2.2" />
    <circle cx="18.5" cy="12" r="2.6" />
    <path d="M7.6 7.7 16 11M7.6 16.3 16 13M5.5 9.2v5.6" />
  </Svg>
);
/** Shield with a check: tested and secured. */
export const ShieldCheck = (p: P) => (
  <Svg {...p}>
    <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z" />
    <path d="m8.8 12.2 2.2 2.2 4.3-4.5" />
  </Svg>
);

/** Phone with a screen line: mobile clients. */
export const Phone = (p: P) => (
  <Svg {...p}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M10.5 18.5h3M9 6h6" />
  </Svg>
);

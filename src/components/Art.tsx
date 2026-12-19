// Custom animated illustrations, each tied to a part of Prabin's story. Motion lives in index.css.

/** ECG trace for the Swostha (health) tile. A bright pulse runs along a faint baseline. */
export const Heartbeat = ({ className = "" }: { className?: string }) => {
  const d = "M0 50H110l8-7 7 7h22l7-38 9 70 8-48 6 16h28l9-9 9 9H260l8-7 7 7h22l7-38 9 70 8-48 6 16h28l9-9 9 9H420";
  return (
    <svg viewBox="0 0 420 100" preserveAspectRatio="none" className={className} aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path className="ecg-pulse" d={d} pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

/** The medical delivery drone from the FETE project: red cross, a parcel and spinning rotors. */
export const Drone = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 96 64" className={className} aria-hidden>
    <g className="drone-bob">
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M22 22h52M30 22l6 9M66 22l-6 9" />
        <path d="M14 16v6M82 16v6" />
      </g>
      <ellipse className="rotor" cx="14" cy="15" rx="12" ry="2.2" fill="currentColor" opacity=".55" />
      <ellipse className="rotor rotor-b" cx="82" cy="15" rx="12" ry="2.2" fill="currentColor" opacity=".55" />
      <rect x="33" y="27" width="30" height="13" rx="6.5" fill="currentColor" />
      <path d="M48 30.5v6M45 33.5h6" stroke="rgb(var(--accent))" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M48 40v6" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
      <rect x="41" y="46" width="14" height="11" rx="2" fill="rgb(var(--accent))" />
      <path d="M41 50h14" stroke="rgb(var(--paper))" strokeWidth="1.4" />
    </g>
  </svg>
);

/** Two Himalayan ranges (far and near) with snowcaps on the far peaks, drawn in as the footer arrives.
 *  Uses "slice" so it fills the width without stretching: the sun stays round, caps stay on their peaks. */
const FAR = "M0 220V150L90 120L160 140L250 70L310 100L380 38L440 92L520 58L600 110L680 78L760 120L840 48L900 86L980 64L1060 114L1140 74L1220 100L1300 56L1380 94L1440 80V220Z";
const NEAR = "M0 220V178L120 142L200 166L300 116L360 142L460 96L540 152L640 120L720 162L820 108L900 146L1000 124L1100 166L1200 120L1300 152L1440 132V220Z";
// Outline only the ridge, not the filled shape's bottom and side edges.
const ridgeOnly = (d: string) => d.replace(/^M0 220V/, "M0 ").replace(/V220Z$/, "");
// Each cap sits on a far peak: [peakX, peakY].
const CAPS: [number, number][] = [[380, 38], [840, 48], [1300, 56], [250, 70], [520, 58]];

// Prayer flags (blue, white, red, green, yellow) on strings tied to real anchor points.
const FLAG_COLORS = ["#2f6fd6", "#f4f2ec", "#d8392b", "#2e9b4f", "#efbe2f"];
type Str = { x0: number; y0: number; cx: number; cy: number; x1: number; y1: number; n: number };
const STRINGS: Str[] = [
  { x0: 410, y0: 110, cx: 710, cy: 188, x1: 1010, y1: 110, n: 17 }, // pagoda finial to stupa spire
  { x0: 1010, y0: 110, cx: 1120, cy: 150, x1: 1230, y1: 212, n: 7 }, // spire down to the ground
];
const flagsOn = (s: Str, offset: number) =>
  Array.from({ length: s.n }, (_, i) => {
    const t = (i + 0.5) / s.n;
    const x = (1 - t) ** 2 * s.x0 + 2 * (1 - t) * t * s.cx + t ** 2 * s.x1;
    const y = (1 - t) ** 2 * s.y0 + 2 * (1 - t) * t * s.cy + t ** 2 * s.y1;
    return { x, y, fill: FLAG_COLORS[(i + offset) % 5], key: `${offset}-${i}` };
  });
const flags = [...flagsOn(STRINGS[0], 0), ...flagsOn(STRINGS[1], 2)];

/** A row of Newari-style houses (brick body, sloped roof, small windows) along the valley floor. */
const HOUSES: [number, number, number][] = [
  // [x, width, height]
  [470, 46, 30], [520, 38, 40], [562, 52, 26], [618, 40, 36], [662, 48, 30], [714, 36, 44], [754, 50, 28], [808, 42, 38], [854, 46, 24], [904, 34, 32],
];
const Houses = () => (
  <g className="valley" fill="rgb(var(--paper))" stroke="rgb(var(--ink) / 0.7)" strokeWidth="1.3" strokeLinejoin="round">
    {HOUSES.map(([x, w, h]) => (
      <g key={x}>
        <path d={`M${x} 214V${214 - h}H${x + w}V214`} />
        <path d={`M${x - 5} ${216 - h}L${x + w / 2} ${202 - h}L${x + w + 5} ${216 - h}Z`} />
        <path d={`M${x + w / 2 - 3} 214V${208 - h * 0.25}H${x + w / 2 + 3}V214`} fill="none" />
        <rect x={x + 6} y={220 - h} width="5" height="6" fill="rgb(var(--accent) / 0.55)" stroke="none" />
        <rect x={x + w - 11} y={220 - h} width="5" height="6" fill="rgb(var(--accent) / 0.55)" stroke="none" />
      </g>
    ))}
  </g>
);

/** Three-tier pagoda in the Kathmandu style, standing on the valley floor at x. */
const Pagoda = ({ x }: { x: number }) => (
  <g className="valley" fill="rgb(var(--paper))" stroke="rgb(var(--ink) / 0.8)" strokeWidth="1.6" strokeLinejoin="round">
    <path d={`M${x - 34} 214V204H${x + 34}V214`} />
    <path d={`M${x - 20} 204V184H${x + 20}V204`} />
    <path d={`M${x - 40} 186L${x - 24} 170H${x + 24}L${x + 40} 186Z`} />
    <path d={`M${x - 14} 170V156H${x + 14}V170`} />
    <path d={`M${x - 32} 158L${x - 18} 144H${x + 18}L${x + 32} 158Z`} />
    <path d={`M${x - 9} 144V134H${x + 9}V144`} />
    <path d={`M${x - 24} 136L${x - 12} 124H${x + 12}L${x + 24} 136Z`} />
    <path d={`M${x} 124V110`} fill="none" />
    <circle cx={x} cy={108} r="2.6" fill="rgb(var(--accent))" stroke="none" />
  </g>
);

/** Stupa: platform, white dome, square harmika and a tapering spire of rings. */
const Stupa = ({ x }: { x: number }) => (
  <g className="valley" fill="rgb(var(--paper))" stroke="rgb(var(--ink) / 0.8)" strokeWidth="1.6" strokeLinejoin="round">
    <path d={`M${x - 70} 214V208H${x + 70}V214`} />
    <path d={`M${x - 52} 208V204H${x + 52}V208`} />
    <path d={`M${x - 44} 204A44 40 0 0 1 ${x + 44} 204Z`} />
    <path d={`M${x - 11} 164V150H${x + 11}V164`} />
    <path d={`M${x - 9} 150L${x - 3} 116H${x + 3}L${x + 9} 150Z`} />
    <path d={`M${x - 7} 140H${x + 7}M${x - 6} 132H${x + 6}M${x - 5} 124H${x + 5}`} fill="none" />
    <path d={`M${x - 7} 116H${x + 7}L${x} 108Z`} fill="rgb(var(--accent))" stroke="none" />
  </g>
);

export const Ridge = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
    <circle className="ridge-sun" cx="1130" cy="46" r="20" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />
    <path className="ridge-fill" d={FAR} fill="rgb(var(--ink) / 0.05)" />
    <path className="ridge-line" d={ridgeOnly(FAR)} pathLength={1} fill="none" stroke="rgb(var(--muted) / 0.7)" strokeWidth="1.5" strokeLinejoin="round" />
    <g className="ridge-snow">
      {CAPS.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}L${x - 16} ${y + 21}L${x - 6} ${y + 16}L${x} ${y + 23}L${x + 7} ${y + 15}L${x + 15} ${y + 19}Z`} fill="rgb(var(--paper))" stroke="rgb(var(--muted) / 0.7)" strokeWidth="1.2" strokeLinejoin="round" />
      ))}
    </g>
    <path className="ridge-fill" d={NEAR} fill="rgb(var(--paper))" />
    <path className="ridge-line" d={ridgeOnly(NEAR)} pathLength={1} fill="none" stroke="rgb(var(--ink) / 0.8)" strokeWidth="2" strokeLinejoin="round" />
    <path className="valley" d="M0 214H1440V220H0Z" fill="rgb(var(--paper))" />
    <path className="ridge-line" d="M0 214H1440" pathLength={1} stroke="rgb(var(--ink) / 0.8)" strokeWidth="1.6" />
    <Houses />
    <Pagoda x={410} />
    <Stupa x={1010} />
    <g className="valley">
      {STRINGS.map((s, i) => (
        <path key={i} d={`M${s.x0} ${s.y0}Q${s.cx} ${s.cy} ${s.x1} ${s.y1}`} fill="none" stroke="rgb(var(--muted))" strokeWidth="1" />
      ))}
      {flags.map((f, i) => (
        <rect key={f.key} className="prayer-flag" x={f.x - 6} y={f.y} width="12" height="15" fill={f.fill} stroke="rgb(var(--ink) / 0.25)" strokeWidth="0.6" style={{ animationDelay: `${-i * 0.23}s` }} />
      ))}
    </g>
  </svg>
);

/** Flag of Nepal (simplified proportions): the only non-rectangular national flag. */
export const NepalFlag = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 34 42" className={className} role="img" aria-label="Flag of Nepal">
    <path d="M2 2 31 20H13L31 40H2Z" fill="#dc143c" stroke="#003893" strokeWidth="2.4" strokeLinejoin="miter" />
    <path d="M7.5 13.5a5 5 0 0 0 9 0a4.5 3 0 0 1-9 0Z" fill="#fff" />
    <circle cx="10.6" cy="31" r="3.2" fill="#fff" />
    <g stroke="#fff" strokeWidth="1.1" strokeLinecap="round">
      <path d="M10.6 25.8v1.4M10.6 34.8v1.4M5.4 31h1.4M14.4 31h1.4M6.9 27.3l1 1M13.3 33.7l1 1M6.9 34.7l1-1M13.3 28.3l1-1" />
    </g>
  </svg>
);

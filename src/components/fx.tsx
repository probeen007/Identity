// Effects are CSS (see index.css); these helpers only feed pointer position into CSS variables.
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const mouse = (e: PointerEvent) => e.pointerType === "mouse";

/** Sets --mx/--my (px) for the card spotlight. */
export function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Sets --px/--py in -0.5..0.5 for tilt and magnetic effects; resets on leave. */
function track(e: PointerEvent<HTMLElement>) {
  if (!mouse(e)) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
  e.currentTarget.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
}
function reset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--px", "0");
  e.currentTarget.style.setProperty("--py", "0");
}

export const Tilt = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`tilt ${className}`} onPointerMove={track} onPointerLeave={reset}>
    <div className="tilt-inner">{children}</div>
  </div>
);

export const Magnetic = ({ children }: { children: ReactNode }) => (
  <span className="magnetic" onPointerMove={track} onPointerLeave={reset}>
    {children}
  </span>
);

/** Counts up once in view. Server HTML keeps the real number. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - t0) / 1600, 1);
        setN(Math.round(to * (1 - (1 - p) ** 4)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export const ScrollProgress = () => <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent" />;

export const DrawLine = ({ className = "" }: { className?: string }) => (
  <div aria-hidden className={`pointer-events-none absolute w-px bg-line ${className}`}>
    <div className="draw-line absolute inset-0 origin-top bg-accent" />
  </div>
);

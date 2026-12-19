// Custom cursor (mouse only) and tiny synthesized UI sounds (off by default, no audio files).
import { useEffect, useRef } from "react";

/* ---------- sound ---------- */
let ctx: AudioContext | null = null;
export const soundOn = () => localStorage.getItem("sound") === "on";
export function setSound(on: boolean) {
  localStorage.setItem("sound", on ? "on" : "off");
  if (on) {
    ctx ??= new AudioContext();
    blip(660, 0.08, 0.05);
  }
}
/** One short sine blip with a quick decay. */
function blip(freq: number, dur = 0.04, gain = 0.025, slideTo?: number) {
  if (!ctx || !soundOn()) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur);
}

const INTERACTIVE = "a, button, [data-cursor]";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (soundOn()) {
      // Browsers need a gesture before audio; resume on the first one.
      const wake = () => (ctx ??= new AudioContext()).resume();
      addEventListener("pointerdown", wake, { once: true });
    }
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element).closest(INTERACTIVE);
      if (el && !el.contains(e.relatedTarget as Node)) blip(1500, 0.03, 0.012);
    };
    const onDown = (e: PointerEvent) => (e.target as Element).closest(INTERACTIVE) && blip(520, 0.09, 0.04, 260);
    addEventListener("pointerover", onOver);
    addEventListener("pointerdown", onDown);

    const fine = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return () => (removeEventListener("pointerover", onOver), removeEventListener("pointerdown", onDown));

    document.documentElement.classList.add("has-cursor");
    const p = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
    let raf = 0;
    const move = (e: PointerEvent) => {
      p.x = e.clientX;
      p.y = e.clientY;
      const el = (e.target as Element).closest(INTERACTIVE) as HTMLElement | null;
      const label = el?.dataset.cursor ?? "";
      ring.current!.dataset.state = label ? "label" : el ? "hover" : "";
      ring.current!.dataset.label = label;
    };
    const tick = () => {
      p.rx += (p.x - p.rx) * 0.18;
      p.ry += (p.y - p.ry) * 0.18;
      dot.current!.style.transform = `translate(${p.x}px, ${p.y}px)`;
      ring.current!.style.transform = `translate(${p.rx}px, ${p.ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    const hide = () => document.documentElement.classList.add("cursor-away");
    const show = () => document.documentElement.classList.remove("cursor-away");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerenter", show);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", onOver);
      removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerenter", show);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}

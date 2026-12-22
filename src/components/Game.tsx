// The break room: a real game I built, opened in a native dialog. The iframe only exists while playing,
// so nothing loads until someone asks for it and closing it stops the sound.
import { useEffect, useRef, useState } from "react";
import { game } from "../content";
import { Reveal } from "./Reveal";

const IDLE_MS = 25_000;

/** A salvage ship with its wrecking ball circling on a chain. */
const Orbit = () => (
  <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden>
    <path d="m20 14 5 3.5v5L20 26l-5-3.5v-5z" fill="#3ddbb0" />
    <g className="orbit">
      <path d="M20 20h9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1.5" />
      <circle cx="32" cy="20" r="3.5" fill="#ffb547" />
    </g>
  </svg>
);

export function Game() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [bored, setBored] = useState(false);

  const play = () => {
    setPlaying(true);
    setBored(false);
    dialog.current!.showModal();
  };

  // Ask once, after a stretch with no input at all.
  useEffect(() => {
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];
    let t = 0;
    const stop = () => {
      clearTimeout(t);
      events.forEach((e) => removeEventListener(e, wait));
    };
    const wait = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        stop();
        if (!dialog.current?.open) setBored(true);
      }, IDLE_MS);
    };
    events.forEach((e) => addEventListener(e, wait, { passive: true }));
    wait();
    return stop;
  }, []);

  // The clip loads and runs only while it is on screen.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !playing ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);

  return (
    <section id="game" className="mx-auto grid max-w-page scroll-mt-20 items-center gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">Take a break</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{game.summary}</p>
        <p className="mt-4 text-muted">{game.controls}</p>
        <p className="mt-4 font-mono text-xs text-muted">{game.stack}</p>
      </Reveal>
      <Reveal className="lg:col-span-8">
        <button onClick={play} data-cursor="Play" aria-label={`Play ${game.name}`} className="group relative block w-full overflow-hidden rounded-2xl border border-line text-left">
          <video ref={video} src={game.clip} poster={game.poster} width={960} height={540} muted loop playsInline preload="none" aria-hidden className="block aspect-video w-full object-cover" />
          <span className="absolute bottom-4 left-4 rounded-full bg-accent px-6 py-3 font-medium text-white transition-transform group-hover:scale-105 dark:text-paper md:bottom-6 md:left-6">Play {game.name}</span>
        </button>
      </Reveal>

      <button
        onClick={play}
        aria-label="Bored? Play my game"
        className="fixed bottom-5 right-[7.25rem] z-40 hidden h-10 items-center rounded-full border border-line bg-paper/80 text-muted shadow-sm backdrop-blur-md transition hover:text-ink active:scale-95 md:flex"
      >
        <span className={`overflow-hidden whitespace-nowrap text-sm font-medium text-ink transition-[max-width,padding] duration-500 ${bored ? "max-w-60 pl-4" : "max-w-0"}`}>Bored? Play my game</span>
        <Orbit />
      </button>

      <dialog ref={dialog} onClose={() => setPlaying(false)} aria-label={game.name} className="game-dialog">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="font-medium">{game.name}</span>
            <button onClick={() => dialog.current!.close()} className="min-h-11 rounded-full border border-white/30 px-5 text-sm font-medium hover:border-white">
              Back to portfolio
            </button>
          </div>
          {playing && <iframe src={game.src} title={game.name} allow="autoplay" onLoad={(e) => e.currentTarget.contentWindow?.focus()} className="min-h-0 w-full flex-1 border-0" />}
        </div>
      </dialog>
    </section>
  );
}

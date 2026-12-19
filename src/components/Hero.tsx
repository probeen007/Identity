import { useRef, type CSSProperties } from "react";
import { ArrowRight, CodeBranch, Envelope } from "./Icons";
import { Particles } from "./Particles";
import { profile } from "../content";
import { Magnetic, Tilt, spotlight } from "./fx";

// A line of display type whose letters rise out of a clipped baseline, one after another.
const Line = ({ text, from }: { text: string; from: number }) => (
  <span className="word" aria-hidden>
    {[...text].map((ch, i) => (
      <span key={i} style={{ "--i": from + i } as CSSProperties}>
        {ch}
      </span>
    ))}
  </span>
);

export function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [first, last] = profile.name.split(" ");
  const [lead, rest] = profile.headline.split(", ");
  return (
    <>
      <section id="top" onPointerMove={spotlight} className="stage relative mx-auto max-w-page px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <Particles target={nameRef} />
        <div className="rise mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>
          <span className="font-mono text-sm text-muted">
            {profile.role}, {profile.location}
          </span>
        </div>

        <div className="relative">
          <h1 ref={nameRef} className="relative z-10 text-white mix-blend-difference text-[clamp(3.4rem,15vw,13rem)] font-semibold uppercase leading-[0.86] tracking-[-0.06em]">
            <Line text={first} from={0} />
            <br />
            <Line text={last} from={first.length} />
            <span className="sr-only">{profile.name}, {profile.role}</span>
          </h1>

          <div className="rise mt-8 w-52 sm:w-60 md:absolute md:right-[2%] md:top-[-18%] md:mt-0 md:w-[min(24%,300px)]" style={{ "--d": "300ms" } as CSSProperties}>
            <Tilt className="relative rotate-[2.5deg]">
              <div className="aura" aria-hidden />
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={600}
                height={772}
                className="portrait aspect-[4/5] w-full rounded-2xl border border-line object-cover object-top shadow-[0_30px_80px_-30px_rgb(var(--ink)/0.45)]"
              />
            </Tilt>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
          <p className="rise text-balance text-2xl font-medium leading-snug tracking-tight md:col-span-7 md:text-[2rem]" style={{ "--d": "550ms" } as CSSProperties}>
            {lead}, <span className="glow text-accent">{rest}</span>
          </p>
          <div className="rise md:col-span-5" style={{ "--d": "650ms" } as CSSProperties}>
            <p className="max-w-md leading-relaxed text-muted">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-paper transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  <Envelope size={19} /> Hire me
                </a>
              </Magnetic>
              <a href={profile.resume} download className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition hover:border-ink active:scale-[0.98]">
                Résumé <ArrowRight size={18} className="rotate-90 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="grid h-12 w-12 place-items-center rounded-full border border-line transition hover:border-ink">
                <CodeBranch size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

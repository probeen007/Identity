import type { ComponentType } from "react";
import { experience, profile, robotics, skills } from "../content";
import { Drone } from "./Art";
import { Database, Neurons, Servers, ShieldCheck, Tick, Window } from "./Icons";
import { Reveal } from "./Reveal";
import { DrawLine } from "./fx";

const DISPLAY = "text-[clamp(2.5rem,7vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]";

function Logo({ src, name }: { src?: string; name: string }) {
  if (src) return <img src={src} alt="" width={48} height={48} loading="lazy" className="relative h-12 w-12 rounded-xl border border-line bg-white object-contain p-1.5" />;
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("");
  return (
    <div className="relative grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface font-semibold text-muted" aria-hidden>
      {initials}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-y border-line bg-surface/60">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
        <Reveal className="md:col-span-12">
          <h2 className={DISPLAY}>Experience</h2>
        </Reveal>
        <div className="md:col-span-4">
          <p className="max-w-sm leading-relaxed text-muted md:sticky md:top-28">{profile.bio}</p>
        </div>
        <ol className="relative md:col-span-8">
          <DrawLine className="bottom-8 left-6 top-6" />
          {experience.map((r) => (
            <Reveal as="li" key={r.company} className="grid grid-cols-[auto_1fr] gap-5 border-b border-line py-8 first:pt-0 last:border-0">
              <Logo src={r.logo} name={r.company} />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold">{r.title}</h3>
                  <span className="font-mono text-sm text-muted">{r.period}</span>
                </div>
                <p className="mt-1 text-muted">
                  {r.company}, {r.place}
                </p>
                <p className="mt-3 max-w-xl leading-relaxed">{r.note}</p>
                <ul className="mt-4 space-y-2">
                  {r.wins.map((w) => (
                    <li key={w} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Tick size={16} className="mt-0.5 shrink-0 text-accent" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const photos = {
  drone: { src: "/robotics/drone.webp", w: 600, h: 400, alt: "The finished medical delivery drone with its first-aid payload box", caption: "The finished drone, carrying a first-aid box" },
  presenting: { src: "/robotics/presenting.webp", w: 600, h: 400, alt: "Prabin explaining the drone to the chief guest at the FETE National Exhibition", caption: "Explaining the drone to the chief guest at FETE" },
  controller: { src: "/robotics/controller.webp", w: 550, h: 975, alt: "Flight controller board and wiring during configuration", caption: "Configuring the flight controller" },
  build: { src: "/robotics/build.webp", w: 550, h: 975, alt: "The drone frame during the initial build", caption: "The frame during the first build" },
};

type Photo = (typeof photos)[keyof typeof photos];
const Shot = ({ p, badge }: { p: Photo; badge?: string }) => (
  <figure className="group">
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
      {badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg dark:text-paper">{badge}</span>
      )}
      <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="block h-auto w-full transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
    </div>
    <figcaption className="mt-2 text-xs leading-snug text-muted">{p.caption}</figcaption>
  </figure>
);

export function Robotics() {
  return (
    <section id="robotics" className="scroll-mt-20 overflow-hidden">
      <div className="mx-auto max-w-page px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <p className="font-mono text-sm text-accent">Before software</p>
          <h2 className={`${DISPLAY} mt-3`}>
            Robotics
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            I designed and built a medical delivery drone, and <span className="font-semibold text-ink">showcased it at the FETE National Exhibition</span> in 2024.
          </p>
        </Reveal>
      </div>

      {/* The drone flies the width of the page along a dashed route as this band scrolls past. */}
      <div className="flight relative mt-6 h-28 md:h-36" aria-hidden>
        <svg className="absolute inset-x-0 top-1/2 h-10 w-full -translate-y-1/2 text-line" preserveAspectRatio="none" viewBox="0 0 1000 40">
          <path d="M0 30C180 0 320 40 500 18S820 4 1000 26" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 10" vectorEffect="non-scaling-stroke" />
        </svg>
        <Drone className="drone absolute top-1/2 w-24 -translate-y-1/2 text-ink md:w-32" />
      </div>

      <div className="mx-auto grid max-w-page gap-10 px-5 pb-20 md:grid-cols-12 md:px-8 md:pb-28">
        <Reveal className="md:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.08] px-3 py-1 text-sm font-semibold text-accent">
            {robotics.exhibited}, 2024
          </p>
          <h3 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{robotics.title}</h3>
          <p className="mt-2 font-mono text-sm text-muted">
            {robotics.role}, {robotics.org} / {robotics.period}
          </p>
          <p className="mt-5 leading-relaxed text-muted">{robotics.summary}</p>
          <ul className="mt-6 space-y-3">
            {robotics.points.map((pt) => (
              <li key={pt} className="flex gap-3 leading-relaxed">
                <Tick size={18} className="mt-1 shrink-0 text-accent" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="grid gap-3 sm:grid-cols-[2fr_3fr] md:col-span-7">
          <div className="grid content-start gap-3">
            <Shot p={photos.drone} badge="FETE National Exhibition, 2024" />
            <Shot p={photos.presenting} />
          </div>
          <div className="grid grid-cols-2 content-start gap-3">
            <Shot p={photos.controller} />
            <Shot p={photos.build} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const groupIcon: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Frontend: Window,
  Backend: Servers,
  "Data and infra": Database,
  "AI and ML": Neurons,
  Engineering: ShieldCheck,
};

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-page scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <h2 className={DISPLAY}>Skills</h2>
      </Reveal>
      <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {skills.map((g) => {
          const Icon = groupIcon[g.group] ?? Window;
          return (
            <Reveal key={g.group} className="group">
              <Icon size={30} className="skill-icon mb-4 text-accent" />
              <h3 className="mb-4 font-mono text-sm text-accent">{g.group}</h3>
              <ul className="space-y-2">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

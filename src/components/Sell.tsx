// The selling sections: what Prabin offers (each claim backed by evidence) and the working process.
import type { ComponentType } from "react";
import { checklist, process, services } from "../content";
import { ArrowOut, Phone, Servers, ShieldCheck, Tick, Window } from "./Icons";
import { Reveal } from "./Reveal";
import { spotlight } from "./fx";

const DISPLAY = "text-[clamp(2.5rem,7vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]";

/** Hand-drawn checkbox: the box draws first, then the tick, as the row scrolls into view. */
const CheckBox = () => (
  <svg viewBox="0 0 40 40" className="check h-9 w-9 shrink-0 md:h-11 md:w-11" aria-hidden>
    <rect className="check-box" x="3" y="3" width="34" height="34" rx="9" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2" />
    <path className="check-tick" d="M11 21.5c2.6 1.8 4.4 3.7 5.9 6C20 21 24.3 15.6 30 12" pathLength={1} fill="none" stroke="rgb(var(--accent))" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Checklist() {
  return (
    <section id="why" className="mx-auto max-w-page scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-sm text-accent">For hiring managers</p>
        <h2 className={`${DISPLAY} mt-3`}>
          The hiring
          <br />
          checklist
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">The questions you are already asking. Open any one for the evidence.</p>
      </Reveal>
      <ol className="mt-12 border-t border-line">
        {checklist.map((c, i) => (
          <li key={c.q} className="check-row border-b border-line">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-6 md:gap-8 md:py-7 [&::-webkit-details-marker]:hidden">
                <span className="w-7 font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <CheckBox />
                <span className="flex-1">
                  <span className="block text-xl font-semibold tracking-tight md:text-3xl">{c.q}</span>
                  <span className="mt-1 block text-muted">{c.a}</span>
                </span>
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-xl transition-transform duration-300 group-open:rotate-45 group-hover:border-ink">+</span>
              </summary>
              <div className="pb-7 pl-12 md:pl-[8.5rem]">
                <ul className="space-y-3">
                  {c.evidence.map((e) => (
                    <li key={e} className="flex gap-3 leading-relaxed">
                      <Tick size={18} className="mt-1 shrink-0 text-accent" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
                <a href={c.link} className="sweep mt-5 inline-flex items-center gap-1 text-sm font-medium">
                  See it in the work <ArrowOut size={15} />
                </a>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

const serviceIcon: ComponentType<{ size?: number; className?: string }>[] = [Window, ShieldCheck, Phone, Servers];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-page scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <h2 className={DISPLAY}>
          What I can
          <br />
          do for you
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Whether you are hiring for your team or need a product built, this is where I add the most value.</p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {services.map((s, i) => {
          const Icon = serviceIcon[i];
          return (
            <Reveal key={s.title} className="h-full">
              <article onPointerMove={spotlight} className={`spot group flex h-full flex-col rounded-2xl border border-line p-7 md:p-9 ${i === 0 ? "bg-ink text-paper" : "bg-surface"}`}>
                <div className="flex items-start justify-between gap-6">
                  <h3 className="max-w-xs text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                  <Icon size={34} className="skill-icon shrink-0 text-accent" />
                </div>
                <p className={`mt-4 max-w-md leading-relaxed ${i === 0 ? "text-paper/75" : "text-muted"}`}>{s.pitch}</p>
                <p className={`mt-auto flex gap-3 border-t pt-5 text-sm leading-relaxed ${i === 0 ? "border-paper/15" : "border-line"}`} style={{ marginTop: "2rem" }}>
                  <Tick size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="font-semibold">Proof: </span>
                    {s.proof}
                  </span>
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <h2 className={DISPLAY}>How I work</h2>
      </Reveal>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {process.map((p) => (
          <li key={p.verb} className="process-step group relative bg-paper p-7">
            <span aria-hidden className="process-bar absolute inset-x-0 top-0 h-[3px] origin-left bg-accent" />
            <h3 className="text-2xl font-semibold tracking-tight">{p.verb}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

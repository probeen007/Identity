import { Heartbeat } from "./Art";
import { ArrowOut, Tick } from "./Icons";
import { featured, more, type Project } from "../content";
import { Reveal } from "./Reveal";
import { CountUp, spotlight } from "./fx";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((s) => (
        <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

function OrgLine({ p }: { p: Project }) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      {p.orgLogo && <img src={p.orgLogo} alt="" width={28} height={28} className="h-7 w-7 rounded-md bg-white object-contain p-0.5" />}
      <span>{p.org}</span>
      <span aria-hidden>/</span>
      <span className="font-mono text-xs">{p.period}</span>
    </div>
  );
}

function Built({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b} className="flex gap-3 leading-relaxed">
          <Tick size={18} className="mt-1 shrink-0 text-accent" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function VisitLink({ p }: { p: Project }) {
  if (!p.href) return null;
  return (
    <a href={p.href} target="_blank" rel="noreferrer" data-cursor="Visit" className="group inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline">
      {p.hrefLabel} <ArrowOut size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

// Visual side of a case card: the real screenshot, or a typographic tile for internal products.
function Visual({ p }: { p: Project }) {
  if (p.image)
    return (
      <a href={p.href} target="_blank" rel="noreferrer" tabIndex={-1} data-cursor="View" className="block h-full min-h-64 overflow-hidden bg-paper">
        <img src={p.image} alt={p.imageAlt} loading="lazy" width={1100} height={619} className="h-full w-full object-cover object-left-top transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
      </a>
    );
  return (
    <div className="relative flex h-full min-h-64 flex-col justify-between overflow-hidden bg-accent p-8 text-white dark:text-paper">
      {p.orgLogo && <img src={p.orgLogo} alt="" width={56} height={56} className="h-14 w-14 rounded-xl bg-white object-contain p-1.5" />}
      <Heartbeat className="pointer-events-none absolute inset-x-0 top-[38%] h-24 w-full opacity-90" />
      <p aria-hidden className="relative text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.85] tracking-[-0.05em]">{p.name}</p>
      <p className="font-mono text-sm">Digital health, Nepal</p>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-page scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">Case studies</h2>
      </Reveal>

            <ol className="mt-12 space-y-8 lg:space-y-16">
        {featured.map((p, i) => (
          <li key={p.slug}>
            <article onPointerMove={spotlight} className="spot group grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-12">
              <div className={`flex flex-col gap-6 p-6 md:p-10 lg:col-span-7 ${i % 2 ? "lg:order-last" : ""}`}>
                <OrgLine p={p} />
                <div>
                  <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted">{p.summary}</p>
                  <dl className="mt-5 grid max-w-xl gap-3 text-sm leading-relaxed">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-accent">Why it exists</dt>
                      <dd className="mt-1">{p.challenge}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-accent">My role</dt>
                      <dd className="mt-1">{p.role}</dd>
                    </div>
                  </dl>
                </div>
                {p.stats && (
                  <dl className="grid max-w-md grid-cols-2 gap-4">
                    {p.stats.map((s) => (
                      <div key={s.label} className="flex flex-col gap-1 border-l-2 border-accent pl-4">
                        <dt className="text-sm text-muted">{s.label}</dt>
                        <dd className="order-first text-3xl font-semibold tracking-tight md:text-4xl">
                          <CountUp to={s.value} suffix={s.suffix} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-accent">What I built</p>
                  <Built items={p.built} />
                </div>
                <div className="rounded-xl border border-line bg-paper px-5 py-4">
                  <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Hardest problem I solved</p>
                  <p className="leading-relaxed">{p.hardest}</p>
                </div>
                <p className="rounded-xl border-l-4 border-accent bg-paper px-5 py-4 leading-relaxed">
                  <span className="mb-1 block font-mono text-xs uppercase tracking-wider text-accent">Outcome</span>
                  {p.outcome}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Stack items={p.stack} />
                  <div className="flex flex-wrap gap-5">
                    <VisitLink p={p} />
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer" data-cursor="Code" className="group inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline">
                        Source code <ArrowOut size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <Visual p={p} />
              </div>
            </article>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20">
        <h3 className="text-2xl font-semibold tracking-tight">More problems I solved</h3>
      </Reveal>
      <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {more.map((m) => {
          const inner = (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{m.who}</p>
                  <h4 className="mt-1 text-lg font-semibold">{m.name}</h4>
                </div>
                {m.href && <ArrowOut size={18} className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />}
              </div>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">Why I built it. </span>
                {m.problem}
              </p>
              <p className="text-sm leading-relaxed">
                <span className="font-semibold">What it solves. </span>
                {m.solution}
              </p>
              <p className="mt-auto pt-2 font-mono text-xs text-muted">{m.stack}</p>
            </>
          );
          const cls = "spot group flex flex-col gap-3 bg-paper p-6 transition-colors hover:bg-surface";
          return m.href ? (
            <a key={m.name} href={m.href} target="_blank" rel="noreferrer" data-cursor="Open" onPointerMove={spotlight} className={cls}>
              {inner}
            </a>
          ) : (
            <div key={m.name} onPointerMove={spotlight} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}

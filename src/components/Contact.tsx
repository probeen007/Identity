import { credentials, education, profile } from "../content";
import { NepalFlag, Ridge } from "./Art";
import { ArrowOut, CodeBranch, Envelope, ProfileCard } from "./Icons";
import { Reveal } from "./Reveal";
import { spotlight } from "./fx";

export function Credentials() {
  return (
    <section id="education" className="mx-auto max-w-page scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">
          Education and
          <br />
          certificates
        </h2>
      </Reveal>
      <Reveal className="mt-12">
        <div onPointerMove={spotlight} className="spot flex flex-wrap items-end justify-between gap-6 rounded-2xl border border-line bg-surface p-7 md:p-9">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">{education.status}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{education.degree}</h3>
            <p className="mt-2 text-muted">
              {education.school}. {education.partner}
            </p>
          </div>
        </div>
      </Reveal>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {credentials.map((c) => {
          const body = (
            <>
              <span className="font-mono text-xs text-muted">{c.year}</span>
              <span className="mt-3 block text-lg font-semibold leading-snug">{c.title}</span>
              <span className="mt-1 block text-muted">{c.by}</span>
            </>
          );
          const base = "block h-full rounded-2xl border border-line p-6";
          return (
            <Reveal as="li" key={c.title}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" data-cursor="Open" onPointerMove={spotlight} className={`${base} spot group relative transition-colors`}>
                  <ArrowOut size={18} className="absolute right-5 top-5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  {body}
                </a>
              ) : (
                <div className={base}>{body}</div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

export function Contact() {
  const pill = "inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 transition hover:border-ink";
  return (
    <footer id="contact" className="scroll-mt-20 overflow-hidden border-t border-line">
      <div className="mx-auto max-w-page px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <p className="text-xl text-muted md:text-2xl">Open to full-time roles and freelance projects.</p>
          <h2 className="mt-2 text-[clamp(3rem,11vw,10rem)] font-semibold uppercase leading-[0.85] tracking-[-0.06em]">Let's talk</h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Full stack role")}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-opacity hover:opacity-90 active:scale-[0.98]">
              <Envelope size={19} /> Hiring for a role
            </a>
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white transition-opacity hover:opacity-90 active:scale-[0.98] dark:text-paper">
              <Envelope size={19} /> Start a project
            </a>
          </div>
          <a href={`mailto:${profile.email}`} data-cursor="Write" className="sweep mt-10 inline-block break-all text-[clamp(1.5rem,5vw,4rem)] font-medium tracking-tight text-accent">
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className={pill}>
              <ProfileCard size={19} /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className={pill}>
              <CodeBranch size={19} /> GitHub
            </a>
          </div>
        </Reveal>
      </div>
      {/* Himalayan ridgeline, drawn in as the footer arrives. */}
      <Ridge className="mt-12 block h-40 w-full md:h-56" />
      <div className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-4 px-5 py-8 text-sm text-muted md:px-8">
        <span className="inline-flex items-center gap-2.5">
          <NepalFlag className="h-5 w-auto" />
          {profile.name}, {profile.location}
        </span>
        <span className="inline-flex items-center gap-3">
          <span lang="ne" className="text-base text-ink">धन्यवाद</span>
          <span>Thank you for visiting</span>
        </span>
      </div>
      </div>
    </footer>
  );
}

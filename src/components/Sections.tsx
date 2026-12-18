import { useId, useState } from "react";
import { agentic, contact, credentials, experience, fabric, llmPlatform, outcomes, profile, techMap } from "../content";
import type { Bullet, Credential } from "../content";
import { accentChip, accentDot, accentText, btn, Card, Reveal, Section, SectionHeader } from "./ui";

export function LlmPlatform() {
  const s = llmPlatform;
  return (
    <Section id="llm">
      <SectionHeader id="llm" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <div className="grid gap-4 md:grid-cols-2">
        {s.blocks.map((b, i) => (
          <Card key={b.title} delay={i * 60} className="p-6 md:p-7">
            <h3 className={`flex items-center gap-3 text-lg font-semibold md:text-xl ${accentText[b.accent]}`}>
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${accentDot[b.accent]}`} />
              {b.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3 text-[0.94rem] leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70" />
                  {it}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Agentic() {
  const s = agentic;
  return (
    <Section id="agentic">
      <SectionHeader id="agentic" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <div className="grid gap-4 md:grid-cols-2">
        {s.projects.map((p, i) => (
          <Card as="article" id={`proj-${i}`} key={p.title} delay={(i % 2) * 60} className="scroll-mt-24 p-6 md:p-7">
            <span className="inline-block rounded-full border border-cyan/35 bg-cyan/[0.06] px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.25em] text-cyan">
              {p.org}
            </span>
            <h3 className="mt-4 text-lg font-semibold md:text-xl">{p.title}</h3>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-muted-foreground">{p.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Fabric() {
  const s = fabric;
  return (
    <Section id="fabric">
      <SectionHeader id="fabric" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <div className="grid gap-4 md:grid-cols-2">
        {s.cards.map((c, i) => (
          <Card id={`fabric-${i}`} key={c.title} delay={(i % 2) * 60} className="scroll-mt-24 p-6 md:p-7">
            <h3 className="text-lg font-semibold text-violet md:text-xl">{c.title}</h3>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-muted-foreground">{c.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Outcomes() {
  const s = outcomes;
  return (
    <Section id="outcomes">
      <SectionHeader id="outcomes" eyebrow={s.eyebrow} title={s.title} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {s.stats.map((st, i) => (
          <Card as="li" key={st.label} delay={(i % 5) * 50} className="p-5">
            <p className="text-gradient font-display text-3xl font-semibold tracking-tight md:text-[2rem]">{st.value}</p>
            <p className="mt-2 text-[0.82rem] leading-snug text-muted-foreground">{st.label}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
}

function BulletItem({ b }: { b: Bullet }) {
  return (
    <li className="flex gap-3 text-[0.94rem] leading-relaxed text-muted-foreground">
      <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
      <span>
        {b.lead && <strong className="font-semibold text-foreground">{b.lead} </strong>}
        {b.text}
      </span>
    </li>
  );
}

export function Experience() {
  const s = experience;
  return (
    <Section id="experience">
      <SectionHeader id="experience" eyebrow={s.eyebrow} title={s.title} />
      <ol className="grid gap-4">
        {s.roles.map((r, i) => (
          <Card as="li" id={`role-${i}`} key={r.title + r.org} className="scroll-mt-24 p-6 md:p-8">
            <article>
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold md:text-xl">{r.title}</h3>
                  <p className="mt-1 text-[0.94rem] text-cyan">{r.org}</p>
                </div>
                <span className="self-start whitespace-nowrap rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {r.dates}
                </span>
              </div>
              <hr className="my-5 border-border" />
              <ul className="space-y-3">
                {r.bullets.map((b, i) => (
                  <BulletItem key={i} b={b} />
                ))}
              </ul>
            </article>
          </Card>
        ))}
      </ol>
    </Section>
  );
}

export function TechMap() {
  const s = techMap;
  return (
    <Section id="tech">
      <SectionHeader id="tech" eyebrow={s.eyebrow} title={s.title} />
      <div className="grid gap-4 md:grid-cols-2">
        {s.groups.map((g, i) => (
          <Card key={g.title} delay={(i % 2) * 60} className="p-6 md:p-7">
            <h3 className={`font-display text-sm font-semibold uppercase tracking-[0.12em] ${accentText[g.accent]}`}>{g.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.skills.map((sk) => (
                <li key={sk} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8rem] text-foreground/90 ${accentChip[g.accent]}`}>
                  <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${accentDot[g.accent]}`} />
                  {sk}
                </li>
              ))}
            </ul>
          </Card>
        ))}
        <Card className="p-6 md:col-span-2 md:p-7">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">{s.familiar.title}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.familiar.skills.map((sk) => (
              <li key={sk} className="rounded-full border border-border bg-surface px-3 py-1.5 text-[0.8rem] text-muted-foreground">
                {sk}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.82rem] text-muted-foreground">
            <span className="font-mono uppercase tracking-[0.2em]">Domains · </span>
            {profile.domains.join(" · ")}
          </p>
        </Card>
      </div>
    </Section>
  );
}

function CredentialItem({ c, defaultOpen }: { c: Credential; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <Card as="li" className="overflow-hidden">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span>
            <span className="block font-display text-base font-semibold md:text-lg">{c.title}</span>
            <span className="mt-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-cyan">{c.issuer}</span>
          </span>
          <span
            aria-hidden="true"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-surface-strong text-sm transition-transform duration-300 ${open ? "rotate-45 border-cyan/50 text-cyan" : ""}`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={panelId} hidden={!open} className="px-6 pb-6 text-[0.94rem] leading-relaxed text-muted-foreground">
        <p>{c.detail}</p>
        {c.link && (
          <a href={c.link.href} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 text-cyan hover:underline">
            {c.link.label} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </Card>
  );
}

export function Credentials() {
  const s = credentials;
  return (
    <Section id="credentials">
      <SectionHeader id="credentials" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <ul className="grid gap-3">
        {s.items.map((c, i) => (
          <CredentialItem key={c.title} c={c} defaultOpen={i === 0} />
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="glass rounded-[2rem] px-6 py-12 text-center md:px-12 md:py-16">
          <h2 id="contact-title" className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.6rem]">
            {contact.titleStart}
            <span className="text-gradient">{contact.titleAccent}</span>
            {contact.titleEnd}
          </h2>
          <p className="mt-4 text-[0.95rem] text-muted-foreground">
            {profile.location} · {profile.phone} · {profile.email}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className={btn.primary} href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className={btn.lime} href={profile.phoneHref}>{profile.phone}</a>
            <a className={btn.violet} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-[0.82rem] text-muted-foreground">
      © {new Date().getFullYear()} {profile.name} — {profile.location}
    </footer>
  );
}

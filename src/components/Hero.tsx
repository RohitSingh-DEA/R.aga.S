import { profile, RESUME_PATH } from "../content";
import { accentChip, accentDot, btn, Container, Reveal } from "./ui";

export function Hero() {
  const facts = [
    { term: "Location", value: profile.location },
    { term: "Phone", value: profile.phone, href: profile.phoneHref },
    { term: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { term: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, external: true },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="grid-backdrop overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
      <Container>
        <Reveal>
          <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
            {profile.tags.map((t) => (
              <li key={t.label} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-[0.8rem] ${accentChip[t.accent]}`}>
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${accentDot[t.accent]}`} />
                {t.label}
              </li>
            ))}
          </ul>

          <h1 id="hero-title" className="mt-8 font-display text-[3.4rem] font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-[7rem]">
            <span className="text-gradient inline-block">{profile.firstName}</span>
            <br />
            <span className="inline-block">{profile.lastName}</span>
            <span className="sr-only"> — {profile.headline}</span>
          </h1>

          <p className="mt-8 max-w-5xl text-lg font-medium leading-snug text-foreground/90 sm:text-xl md:text-[1.4rem]">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-[1.08rem]">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a className={btn.primary} href={`mailto:${profile.email}`}>Email Rohit</a>
            <a className={btn.violet} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className={btn.neutral} href={RESUME_PATH} download>Download Resume</a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.term} className="glass rounded-3xl px-5 py-4">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-muted-foreground">{f.term}</dt>
                <dd className="mt-2 truncate text-[0.95rem]">
                  {f.href ? (
                    <a
                      href={f.href}
                      className="hover:text-cyan"
                      {...(f.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}

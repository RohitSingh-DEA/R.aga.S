import type { ReactNode, ElementType } from "react";
import type { Accent } from "../content";
import { useReveal } from "../hooks/useReveal";

export const accentText: Record<Accent, string> = {
  cyan: "text-cyan",
  violet: "text-violet",
  lime: "text-lime",
  amber: "text-amber",
};

export const accentDot: Record<Accent, string> = {
  cyan: "bg-cyan",
  violet: "bg-violet",
  lime: "bg-lime",
  amber: "bg-amber",
};

export const accentChip: Record<Accent, string> = {
  cyan: "border-cyan/35 bg-cyan/[0.06]",
  violet: "border-violet/35 bg-violet/[0.06]",
  lime: "border-lime/35 bg-lime/[0.06]",
  amber: "border-amber/35 bg-amber/[0.06]",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  id?: string;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

export function SectionHeader({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-10 md:mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.6rem] md:leading-[1.1]">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{intro}</p>}
    </Reveal>
  );
}

export function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <Container>{children}</Container>
    </section>
  );
}

export function Card({ children, className = "", as = "div", delay = 0, id }: { children: ReactNode; className?: string; as?: ElementType; delay?: number; id?: string }) {
  return (
    <Reveal as={as} delay={delay} id={id} className={`glass glass-hover rounded-3xl ${className}`}>
      {children}
    </Reveal>
  );
}

const btnBase =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:px-6 sm:py-3 sm:text-[0.95rem]";

export const btn = {
  primary: `${btnBase} bg-cyan text-primary-foreground hover:brightness-110 hover:shadow-[0_10px_30px_-10px_var(--cyan)]`,
  violet: `${btnBase} border border-violet/45 bg-violet/[0.08] text-violet hover:bg-violet/[0.16]`,
  lime: `${btnBase} border border-lime/45 bg-lime/[0.06] text-lime hover:bg-lime/[0.14]`,
  neutral: `${btnBase} border border-border bg-surface-strong text-foreground hover:bg-white/[0.14]`,
};

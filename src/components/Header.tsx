import { useEffect, useState } from "react";
import { nav, profile, RESUME_PATH } from "../content";
import { useScrollSpy } from "../hooks/useReveal";

const navIds = nav.map((n) => n.id);

export function Header() {
  const active = useScrollSpy(navIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open ? "glass border-x-0 border-t-0 !bg-background/95" : scrolled ? "glass border-x-0 border-t-0" : "border-b border-border bg-background/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 rounded-full">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-cyan/50 bg-cyan/[0.08] font-display text-xs font-bold text-cyan">
            {profile.initials}
          </span>
          <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold">{profile.name}</span>
          <span className="sr-only"> — back to top</span>
        </a>

        <nav aria-label="Section navigation" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[0.82rem] transition-colors ${
                    active === item.id
                      ? "bg-surface-strong text-cyan"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a href={`mailto:${profile.email}`} className="rounded-full border border-border bg-surface-strong whitespace-nowrap px-4 py-1.5 text-[0.82rem] font-semibold hover:bg-white/[0.14]">
            Email
          </a>
          <a href={RESUME_PATH} download className="rounded-full border border-violet/45 bg-violet/[0.08] whitespace-nowrap px-4 py-1.5 text-[0.82rem] font-semibold text-violet hover:bg-violet/[0.16]">
            Download Resume
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface-strong xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3.5 w-4">
            <span className={`absolute left-0 h-0.5 w-4 rounded bg-foreground transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-4 rounded bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-4 rounded bg-foreground transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border px-5 pb-6 pt-3 xl:hidden">
          <nav aria-label="Mobile section navigation">
            <ul className="grid gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base ${
                      active === item.id ? "bg-surface-strong text-cyan" : "text-foreground hover:bg-surface"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a href={`mailto:${profile.email}`} className="rounded-full border border-border bg-surface-strong px-4 py-2.5 text-center text-sm font-semibold">
              Email
            </a>
            <a href={RESUME_PATH} download className="rounded-full border border-violet/45 bg-violet/[0.08] px-4 py-2.5 text-center text-sm font-semibold text-violet">
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { buildTemplate, channels, type ConnectFields } from "./connect";

type Ref = { n: number; anchor: string; label: string };
type Segment = { text: string; refs: Ref[] };
type Msg =
  | { role: "user"; text: string }
  | { role: "assistant"; segments: Segment[]; done: boolean; grounded: boolean; error?: string };

const SUGGESTIONS = [
  "What has Rohit shipped with MCP?",
  "What business outcomes has he delivered?",
  "How does he evaluate and govern LLM systems?",
  "What's his Microsoft Fabric experience?",
];
const MAX_USER_TURNS = 6;

function plain(m: Msg) {
  return m.role === "user" ? m.text : m.segments.map((s) => s.text).join("").trim();
}

function uniqueRefs(segments: Segment[]) {
  const map = new Map<number, Ref>();
  segments.forEach((s) => s.refs.forEach((r) => map.set(r.n, r)));
  return [...map.values()].sort((a, b) => a.n - b.n);
}

function goTo(anchor: string, onMobile: () => void) {
  const el = document.getElementById(anchor);
  if (!el) return;
  if (window.matchMedia("(max-width: 639px)").matches) onMobile();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.remove("cite-flash");
  void el.offsetWidth;
  el.classList.add("cite-flash");
  window.setTimeout(() => el.classList.remove("cite-flash"), 2200);
}

export function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [connectFor, setConnectFor] = useState<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const userTurns = msgs.filter((m) => m.role === "user").length;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, connectFor]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy || userTurns >= MAX_USER_TURNS) return;
    setInput("");
    setConnectFor(null);
    // Only completed, error-free question/answer pairs go back as context.
    const payload: { role: "user" | "assistant"; content: string }[] = [];
    for (let i = 0; i + 1 < msgs.length; i += 2) {
      const u = msgs[i];
      const a = msgs[i + 1];
      if (u.role === "user" && a.role === "assistant" && a.done && !a.error && plain(a)) {
        payload.push({ role: "user", content: u.text }, { role: "assistant", content: plain(a) });
      }
    }
    payload.push({ role: "user", content: q });
    const idx = msgs.length + 1;
    setMsgs((prev) => [...prev, { role: "user", text: q }, { role: "assistant", segments: [{ text: "", refs: [] }], done: false, grounded: false }]);
    setBusy(true);

    const update = (fn: (m: Extract<Msg, { role: "assistant" }>) => Extract<Msg, { role: "assistant" }>) =>
      setMsgs((prev) => prev.map((m, i) => (i === idx && m.role === "assistant" ? fn(m) : m)));

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: payload }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: "Something went wrong." }));
        update((m) => ({ ...m, done: true, error: err.error || "Something went wrong." }));
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let nl;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line) continue;
          const ev = JSON.parse(line);
          if (ev.t === "text") {
            update((m) => {
              const segs = [...m.segments];
              const last = segs[segs.length - 1];
              segs[segs.length - 1] = { ...last, text: last.text + ev.v };
              return { ...m, segments: segs };
            });
          } else if (ev.t === "cite") {
            update((m) => {
              const segs = [...m.segments];
              const last = segs[segs.length - 1];
              segs[segs.length - 1] = { ...last, refs: ev.refs };
              segs.push({ text: "", refs: [] });
              return { ...m, segments: segs };
            });
          } else if (ev.t === "done") {
            update((m) => ({ ...m, done: true, grounded: !!ev.grounded }));
          } else if (ev.t === "error") {
            update((m) => ({ ...m, done: true, error: ev.v }));
          }
        }
      }
      update((m) => (m.done ? m : { ...m, done: true }));
    } catch (e) {
      if ((e as Error).name !== "AbortError") update((m) => ({ ...m, done: true, error: "Connection lost. Please try again." }));
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMsgs([]);
    setConnectFor(null);
    setBusy(false);
  }

  return (
    <div className="no-print">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-background/80 px-4 py-3 text-sm font-semibold text-foreground shadow-[0_18px_50px_-20px_var(--cyan)] backdrop-blur-md transition hover:border-cyan/70 sm:bottom-6 sm:right-6"
          aria-haspopup="dialog"
        >
          <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-cyan text-[0.7rem] font-bold text-primary-foreground">AI</span>
          Ask about Rohit
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Ask about Rohit — portfolio assistant"
          className="glass fixed inset-0 z-[55] flex flex-col !bg-background/95 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(640px,calc(100dvh-6rem))] sm:w-[400px] sm:rounded-3xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
            <div>
              <p className="font-display text-[0.95rem] font-semibold">Ask about Rohit</p>
              <p className="text-[0.72rem] text-muted-foreground">Answers come only from this page, with sources.</p>
            </div>
            <div className="flex items-center gap-1.5">
              {msgs.length > 0 && (
                <button type="button" onClick={reset} className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.75rem] text-muted-foreground hover:bg-surface-strong hover:text-foreground">
                  New chat
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="grid h-8 w-8 place-items-center rounded-full border border-border bg-surface-strong">
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>

          <div ref={logRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4" aria-live="polite">
            {msgs.length === 0 && (
              <div>
                <p className="text-[0.9rem] leading-relaxed text-muted-foreground">
                  Hi! Ask anything about Rohit’s work — projects, outcomes, skills or experience. Every answer links to where it appears on this page.
                </p>
                <ul className="mt-4 grid gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button type="button" onClick={() => ask(s)} className="w-full rounded-2xl border border-border bg-surface px-3.5 py-2.5 text-left text-[0.85rem] hover:border-cyan/40 hover:bg-surface-strong">
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-cyan/15 px-3.5 py-2 text-[0.88rem]">{m.text}</p>
                </div>
              ) : (
                <AssistantMessage
                  key={i}
                  m={m}
                  question={(msgs[i - 1] as { text: string }).text}
                  connectOpen={connectFor === i}
                  onConnect={() => setConnectFor(connectFor === i ? null : i)}
                  onCite={(a) => goTo(a, () => setOpen(false))}
                />
              ),
            )}
          </div>

          <form
            className="border-t border-border p-3"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            {userTurns >= MAX_USER_TURNS ? (
              <p className="px-2 py-2 text-center text-[0.8rem] text-muted-foreground">
                That’s the limit for one chat.{" "}
                <button type="button" onClick={reset} className="text-cyan underline">Start a new chat</button>
              </p>
            ) : (
              <div className="flex items-end gap-2">
                <label htmlFor="chat-input" className="sr-only">Your question</label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  value={input}
                  maxLength={500}
                  rows={1}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      ask(input);
                    }
                  }}
                  placeholder="Ask about projects, skills, outcomes…"
                  className="max-h-28 min-h-[2.75rem] flex-1 resize-none rounded-2xl border border-border bg-surface px-3.5 py-2.5 text-[0.9rem] placeholder:text-muted-foreground focus:border-cyan/50 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="h-11 shrink-0 rounded-full bg-cyan px-4 text-sm font-semibold text-primary-foreground disabled:opacity-40"
                >
                  {busy ? "…" : "Ask"}
                </button>
              </div>
            )}
            <p className="mt-2 px-1 text-[0.68rem] text-muted-foreground">AI can make mistakes — check the cited section. Chats aren’t stored.</p>
          </form>
        </div>
      )}
    </div>
  );
}

function AssistantMessage({
  m,
  question,
  connectOpen,
  onConnect,
  onCite,
}: {
  m: Extract<Msg, { role: "assistant" }>;
  question: string;
  connectOpen: boolean;
  onConnect: () => void;
  onCite: (anchor: string) => void;
}) {
  const refs = useMemo(() => uniqueRefs(m.segments), [m.segments]);
  const empty = !m.segments.some((s) => s.text.trim());
  return (
    <div className="max-w-[95%]">
      {m.error ? (
        <p className="rounded-2xl border border-amber/30 bg-amber/[0.06] px-3.5 py-2.5 text-[0.85rem] text-amber">{m.error}</p>
      ) : (
        <div className="rounded-2xl rounded-bl-md border border-border bg-surface px-3.5 py-2.5 text-[0.88rem] leading-relaxed">
          {empty && !m.done ? (
            <span className="inline-flex gap-1" aria-label="Thinking">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime [animation-delay:300ms]" />
            </span>
          ) : (
            <p className="whitespace-pre-wrap">
              {m.segments.map((s, i) => (
                <span key={i}>
                  {s.text}
                  {s.refs.map((r) => (
                    <button
                      key={r.n}
                      type="button"
                      onClick={() => onCite(r.anchor)}
                      title={r.label}
                      aria-label={`Source ${r.n}: ${r.label}`}
                      className="mx-0.5 inline-grid h-4 min-w-4 place-items-center rounded-full bg-cyan/20 px-1 align-super font-mono text-[0.6rem] text-cyan hover:bg-cyan/35"
                    >
                      {r.n}
                    </button>
                  ))}
                </span>
              ))}
            </p>
          )}
        </div>
      )}

      {m.done && refs.length > 0 && (
        <div className="mt-2">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">Sources</p>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {refs.map((r) => (
              <li key={r.n}>
                <button type="button" onClick={() => onCite(r.anchor)} className="rounded-full border border-border bg-surface px-2.5 py-1 text-[0.72rem] text-muted-foreground hover:border-cyan/40 hover:text-foreground">
                  <span className="text-cyan">{r.n}</span> {r.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {m.done && m.grounded && !m.error && (
        <div className="mt-3">
          <button
            type="button"
            onClick={onConnect}
            aria-expanded={connectOpen}
            className="inline-flex items-center gap-1.5 rounded-full border border-lime/45 bg-lime/[0.08] px-3.5 py-1.5 text-[0.8rem] font-semibold text-lime hover:bg-lime/[0.16]"
          >
            Connect with Rohit <span aria-hidden="true">→</span>
          </button>
          {connectOpen && <ConnectCard question={question} topics={refs.map((r) => r.label.split(" — ").pop() || r.label)} />}
        </div>
      )}
    </div>
  );
}

function ConnectCard({ question, topics }: { question: string; topics: string[] }) {
  const [f, setF] = useState<ConnectFields>({ name: "", company: "", role: "" });
  const generated = useMemo(() => buildTemplate(question, topics, f), [question, topics, f]);
  const [subject, setSubject] = useState(generated.subject);
  const [body, setBody] = useState(generated.body);
  const [edited, setEdited] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!edited) {
      setSubject(generated.subject);
      setBody(generated.body);
    }
  }, [generated, edited]);

  async function via(id: string) {
    const ch = channels.find((c) => c.id === id)!;
    // Start the copy and the navigation inside the click, so mobile browsers don't block either.
    const copy = ch.copyFirst ? navigator.clipboard?.writeText(`${subject}\n\n${body}`) : undefined;
    const href = ch.href(subject, body);
    if (href.startsWith("http")) window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
    if (!copy) return setNote("");
    try {
      await copy;
      setNote(ch.hint || "Copied.");
    } catch {
      setNote("Couldn’t copy automatically — select the message and copy it.");
    }
  }

  const field = "w-full rounded-xl border border-border bg-surface px-3 py-2 text-[0.82rem] placeholder:text-muted-foreground focus:border-cyan/50 focus:outline-none";

  return (
    <div className="mt-3 rounded-2xl border border-lime/25 bg-lime/[0.03] p-3.5">
      <p className="text-[0.8rem] text-muted-foreground">Send Rohit an opportunity. Fill what you like, edit the draft, then pick how to send it.</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <input aria-label="Your name" placeholder="Your name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input aria-label="Company" placeholder="Company" className={field} value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
        <input aria-label="Role or project" placeholder="Role or project" className={`${field} col-span-2`} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} />
      </div>
      <label className="mt-3 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="connect-subject">Subject</label>
      <input id="connect-subject" className={`${field} mt-1`} value={subject} onChange={(e) => { setEdited(true); setSubject(e.target.value); }} />
      <label className="mt-2 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="connect-body">Message</label>
      <textarea id="connect-body" rows={8} className={`${field} mt-1 resize-y leading-relaxed`} value={body} onChange={(e) => { setEdited(true); setBody(e.target.value); }} />
      <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">Send via</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {channels.map((c) => (
          <button key={c.id} type="button" onClick={() => via(c.id)} className="rounded-full border border-border bg-surface-strong px-3 py-1.5 text-[0.78rem] font-medium hover:border-cyan/40">
            {c.label}
          </button>
        ))}
      </div>
      {note && <p className="mt-2 text-[0.75rem] text-lime" role="status">{note}</p>}
      <p className="mt-2 text-[0.68rem] text-muted-foreground">Nothing is sent from this site — your own app sends it.</p>
    </div>
  );
}

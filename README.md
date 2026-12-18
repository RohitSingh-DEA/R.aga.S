# Rohit Singh — AI Forward Deployed Engineer portfolio

The portfolio site of Rohit Singh, an AI Forward Deployed Engineer: production agentic AI, governed MCP integrations, CI-gated evaluations and Microsoft Fabric data platforms.

It recreates the original Lovable design as static pages, prerendered at build time, with content taken from the latest resume.

## Stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 19 + TypeScript | Typed, component-based, easy to extend |
| Styling | Tailwind CSS v4 + CSS design tokens (OKLCH) | Same tokens as the reference design |
| Build | Vite 8 | Fast builds, small bundle |
| Rendering | Build-time prerender (`react-dom/server`) + hydration | Full HTML for crawlers, link previews and first paint |
| Fonts | Self-hosted via Fontsource (Space Grotesk, Inter Tight, JetBrains Mono) | No third-party requests; latin subsets only |
| Hosting | Vercel (static) | Security headers and caching set in `vercel.json` |

The page itself is static. The only server code is the assistant's API (`api/chat.ts`), and its one secret, `ANTHROPIC_API_KEY`, lives only in Vercel's environment variables.

## Portfolio assistant ("Ask about Rohit")

A chat panel that answers visitors' questions about Rohit's work, with citations that jump to the matching section of the page.

- **Grounding:** `src/corpus.ts` turns `content.ts` into about 50 passages, each tied to an on-page anchor. They are sent to Claude as one custom-content document with native citations enabled, so every claim is tied to a passage. There is no vector database; the whole corpus fits in one prompt.
- **API:** `api/chat.ts`, a Vercel Function that streams NDJSON (`text`, `cite`, `done`, `error`) and calls `claude-haiku-5-5` (override with `CHAT_MODEL`).
- **Guardrails:**
  - It answers only from the document, declines anything else, and has no tools.
  - Questions are capped at 500 characters and conversations at 6 turns; answers are capped at 450 output tokens.
  - It allows about 10 requests per minute and 60 per day per visitor. This limit is best effort, per function instance.
  - Requests from other websites are blocked (same-origin check).
- **Privacy:** chats are not stored.
- **Cost:** the system prompt and document are prompt-cached. Set a monthly spend limit in the Anthropic console.
- **Connect:** after a grounded answer, visitors can draft an opportunity message pre-filled from their question and the cited topics. They send it from their own app (email app, Gmail, Outlook, LinkedIn, WhatsApp, SMS); nothing is sent from this site.

### Configuration

| Variable | Where | Required |
|---|---|---|
| `ANTHROPIC_API_KEY` | Vercel → Project → Settings → Environment Variables (Production) | Yes. Without it the chat replies "offline, email Rohit". |
| `CHAT_MODEL` | same | No (defaults to `claude-haiku-5-5`) |

### Tests and evals

```bash
npm run test:api                                   # offline: validation, streaming, citations, rate limit (needs tests/mock-anthropic.mjs running and ANTHROPIC_BASE_URL=http://localhost:8787)
npm run eval:chat -- https://rohit-ai-hub.vercel.app   # 20-question live eval: citations, no unsupported numbers, declines
```

## Project structure

```
src/
  content.ts            # single source of truth for all text, metrics and links
  App.tsx               # page composition
  components/
    Header.tsx          # sticky nav, scroll-spy, mobile menu
    Hero.tsx
    Sections.tsx        # LLM platform, agentic, Fabric, outcomes, experience, tech map, credentials, contact
    ui.tsx              # Container, Section, Card, Reveal, buttons, accent maps
  hooks/useReveal.ts    # scroll reveal + scroll-spy
  entry-server.tsx      # SSR entry used by the prerender step
  main.tsx              # client entry (hydrates prerendered HTML)
  styles.css            # tokens, glass, grid backdrop, reveal, print and reduced-motion styles
scripts/prerender.mjs   # injects server-rendered HTML into dist/index.html
public/                 # resume PDF, certificate image, OG image, favicon, robots, sitemap
```

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + client build + prerender
npm run preview    # serve dist/
```

## Updating content

Edit `src/content.ts` only. Every metric must match the current resume, so don't add numbers that aren't on it. To swap the resume, replace `public/Rohit-Singh-Resume.pdf` and keep the file name.

If the production domain changes, update `SITE_URL` in `src/content.ts`, the canonical, OG and JSON-LD URLs in `index.html`, and `public/robots.txt` and `public/sitemap.xml`.

## Quality

- Lighthouse (mobile, local production build): Performance 96, Accessibility 100, Best Practices 100, SEO 100
- Keyboard navigable, skip link, visible focus, `prefers-reduced-motion` respected, print styles
- Content is visible without JavaScript; the reveal animation only runs once JS has loaded
- Security headers (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) in `vercel.json`

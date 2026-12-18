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

No backend, no API keys and no environment variables.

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

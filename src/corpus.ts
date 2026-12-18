/**
 * Grounding corpus for the portfolio assistant.
 * Built from content.ts only, so the assistant can never know more than the page shows.
 * Each passage maps to an on-page anchor; citations point visitors back to it.
 */
import { agentic, credentials, experience, fabric, llmPlatform, outcomes, profile, techMap } from "./content.js";

export type Passage = { anchor: string; label: string; text: string };

function bulletText(b: { lead?: string; text: string }) {
  return b.lead ? `${b.lead} ${b.text}` : b.text;
}

export function buildCorpus(): Passage[] {
  const p: Passage[] = [];

  p.push({
    anchor: "top",
    label: "Profile",
    text: `${profile.name} is an ${profile.headline}. ${profile.summary} Based in ${profile.location}. Domains: ${profile.domains.join(", ")}.`,
  });
  p.push({
    anchor: "contact",
    label: "Contact",
    text: `Contact ${profile.name}: email ${profile.email}, phone ${profile.phone}, LinkedIn ${profile.linkedinLabel}. Location: ${profile.location}.`,
  });

  for (const b of llmPlatform.blocks) {
    p.push({ anchor: "llm", label: `LLM platform — ${b.title}`, text: `${b.title}: ${b.items.join("; ")}.` });
  }

  agentic.projects.forEach((pr, i) => {
    p.push({ anchor: `proj-${i}`, label: `Project — ${pr.title}`, text: `${pr.title} (${pr.org}): ${pr.body}` });
  });

  fabric.cards.forEach((c, i) => {
    p.push({ anchor: `fabric-${i}`, label: `Fabric & BI — ${c.title}`, text: `${c.title}: ${c.body}` });
  });

  p.push({
    anchor: "outcomes",
    label: "Outcomes",
    text: `Measured business outcomes: ${outcomes.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join("; ")}.`,
  });

  experience.roles.forEach((r, i) => {
    p.push({ anchor: `role-${i}`, label: `Experience — ${r.title}, ${r.org.split(" (")[0]}`, text: `${r.title} at ${r.org}, ${r.dates}.` });
    r.bullets.forEach((b) => {
      p.push({ anchor: `role-${i}`, label: `Experience — ${r.title}, ${r.org.split(" (")[0]}`, text: `${r.title} at ${r.org.split(" (")[0]}: ${bulletText(b)}` });
    });
  });

  for (const g of techMap.groups) {
    p.push({ anchor: "tech", label: `Skills — ${g.title}`, text: `Skills, ${g.title}: ${g.skills.join(", ")}.` });
  }
  p.push({ anchor: "tech", label: "Skills — Familiar with", text: `Familiar with (not primary skills): ${techMap.familiar.skills.join(", ")}.` });

  for (const c of credentials.items) {
    p.push({ anchor: "credentials", label: `Credential — ${c.title}`, text: `${c.title} (${c.issuer}): ${c.detail}` });
  }

  return p;
}

import { profile } from "../content";

export type ConnectFields = { name: string; company: string; role: string };

export function buildTemplate(question: string, topics: string[], f: ConnectFields) {
  const q = question.length > 140 ? question.slice(0, 137) + "…" : question;
  const topic = q.length > 60 ? q.slice(0, 57) + "…" : q;
  const subject = f.role.trim()
    ? `Opportunity for Rohit Singh: ${f.role.trim()}${f.company.trim() ? ` at ${f.company.trim()}` : ""}`
    : `Opportunity for Rohit Singh — re: ${topic}`;
  const caught = topics.length ? topics.slice(0, 3).join("; ") : "your work on production agentic AI";
  const body = [
    "Hi Rohit,",
    "",
    `I came across your portfolio and asked your assistant: "${q}". I'd like to talk about an opportunity.`,
    "",
    `Role / project: ${f.role.trim() || "[role or project]"}`,
    `Company: ${f.company.trim() || "[company]"}`,
    "Location / remote: [location]",
    "Timeline: [expected start]",
    "",
    `What caught my attention: ${caught}.`,
    "",
    "Would you be open to a quick call this week?",
    "",
    "Best,",
    f.name.trim() || "[your name]",
  ].join("\n");
  return { subject, body };
}

const digits = profile.phone.replace(/[^\d]/g, "");

export type Channel = { id: string; label: string; href: (s: string, b: string) => string; copyFirst?: boolean; hint?: string };

export const channels: Channel[] = [
  {
    id: "mail",
    label: "Email app",
    href: (s, b) => `mailto:${profile.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`,
  },
  {
    id: "gmail",
    label: "Gmail",
    href: (s, b) =>
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`,
  },
  {
    id: "outlook",
    label: "Outlook",
    href: (s, b) =>
      `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(profile.email)}&subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: () => profile.linkedin,
    copyFirst: true,
    hint: "Message copied — paste it into a LinkedIn message.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: (s, b) => `https://wa.me/${digits}?text=${encodeURIComponent(`${s}\n\n${b}`)}`,
  },
  {
    id: "sms",
    label: "SMS",
    href: (s, b) => `sms:+${digits}?&body=${encodeURIComponent(`${s}\n\n${b}`)}`,
  },
];

// Offline tests for /api/chat against the mock Anthropic server.
import handler from "../api/chat";
import { buildCorpus } from "../src/corpus";
import fs from "node:fs";

let failed = 0;
const ok = (cond: unknown, name: string) => { console.log(`${cond ? "PASS" : "FAIL"}  ${name}`); if (!cond) failed++; };
const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/chat", { method: "POST", headers: { "content-type": "application/json", host: "localhost", ...headers }, body: JSON.stringify(body) });

const corpus = buildCorpus();
ok(corpus.length > 30, `corpus has ${corpus.length} passages`);
ok(corpus.every((p) => p.anchor && p.label && p.text.length > 10), "every passage has anchor, label, text");

// Validation
ok((await handler.fetch(new Request("http://localhost/api/chat"))).status === 405, "GET is rejected");
ok((await handler.fetch(req({ messages: [] }))).status === 400, "empty conversation rejected");
ok((await handler.fetch(req({ messages: [{ role: "user", content: "x".repeat(501) }] }))).status === 400, "over-long question rejected");
ok((await handler.fetch(req({ messages: [{ role: "assistant", content: "hi" }] }))).status === 400, "must start with user");
ok((await handler.fetch(req({ messages: [{ role: "user", content: "a" }, { role: "user", content: "b" }] }))).status === 400, "roles must alternate");
ok((await handler.fetch(req({ messages: [{ role: "user", content: "hi" }] }, { origin: "https://evil.example" }))).status === 403, "cross-origin rejected");

// Missing key -> graceful 503
const key = process.env.ANTHROPIC_API_KEY;
delete process.env.ANTHROPIC_API_KEY;
const r503 = await handler.fetch(req({ messages: [{ role: "user", content: "hi" }] }, { "x-forwarded-for": "10.0.0.2" }));
ok(r503.status === 503, "no API key -> 503 with friendly message");
process.env.ANTHROPIC_API_KEY = key;

// Happy path with streaming + citations (mock)
const res = await handler.fetch(req({ messages: [{ role: "user", content: "What has Rohit shipped with MCP?" }] }, { origin: "http://localhost", "x-forwarded-for": "10.0.0.3" }));
const lines = (await res.text()).trim().split("\n").map((l) => JSON.parse(l));
ok(res.status === 200, "stream returns 200");
const text = lines.filter((l) => l.t === "text").map((l) => l.v).join("");
ok(text.includes("FastMCP"), `text streamed: "${text}"`);
const cite = lines.find((l) => l.t === "cite");
ok(cite && cite.refs[0].n === 1 && cite.refs[0].anchor === corpus[6].anchor, `citation mapped to passage 6 -> #${cite?.refs[0].anchor} (${cite?.refs[0].label})`);
ok(lines.at(-1).t === "done" && lines.at(-1).grounded === true, "done + grounded");

const sent = JSON.parse(fs.readFileSync("/tmp/last-anthropic-request.json", "utf8"));
ok(sent.model === "claude-haiku-5-5", "model is claude-haiku-5-5");
ok(sent.max_tokens <= 500, "max_tokens capped");
ok(sent.messages[0].content[0].type === "document" && sent.messages[0].content[0].citations.enabled, "document with citations enabled");
ok(sent.messages[0].content[0].cache_control?.type === "ephemeral", "document is prompt-cached");
ok(!("tools" in sent), "no tools exposed");

// Rate limit
let limited = false;
for (let i = 0; i < 12; i++) {
  const r = await handler.fetch(req({ messages: [{ role: "user", content: "hi" }] }, { "x-forwarded-for": "10.0.0.9" }));
  await r.text();
  if (r.status === 429) { limited = true; break; }
}
ok(limited, "rate limit kicks in at 10/min per visitor");

console.log(failed ? `\n${failed} FAILED` : "\nALL PASSED");
process.exit(failed ? 1 : 0);

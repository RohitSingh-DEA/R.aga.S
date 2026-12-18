// Local preview: serves dist/ and routes /api/chat to the real handler (for UI tests).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import handler from "../api/chat";
const root = path.resolve("dist");
const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".pdf": "application/pdf", ".woff2": "font/woff2", ".woff": "font/woff" };
http.createServer(async (req, res) => {
  if (req.url?.startsWith("/api/chat")) {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const r = await handler.fetch(new Request("http://localhost:4174" + req.url, { method: req.method, headers: req.headers as Record<string, string>, body: req.method === "POST" ? Buffer.concat(chunks) : undefined }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    if (r.body) for await (const c of r.body as unknown as AsyncIterable<Uint8Array>) res.write(c);
    return res.end();
  }
  let f = path.join(root, decodeURIComponent((req.url || "/").split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(4174, () => console.log("local on 4174"));

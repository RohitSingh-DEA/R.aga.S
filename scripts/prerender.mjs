// Injects server-rendered HTML into dist/index.html so crawlers, link previews
// and first paint get full content without waiting for JavaScript.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "dist", "index.html");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const html = await readFile(htmlPath, "utf8");
const out = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
if (out === html) throw new Error("prerender: #root placeholder not found");
await writeFile(htmlPath, out);
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log("prerender: injected", (out.length / 1024).toFixed(1), "KB into dist/index.html");

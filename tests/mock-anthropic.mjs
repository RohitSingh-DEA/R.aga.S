// Minimal stand-in for the Anthropic Messages streaming API, for offline tests.
import http from "node:http";
import fs from "node:fs";
const sse = (ev, data) => `event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`;
http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    fs.writeFileSync("/tmp/last-anthropic-request.json", body);
    res.writeHead(200, { "content-type": "text/event-stream" });
    const msg = { id: "msg_1", type: "message", role: "assistant", model: "mock", content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } };
    res.write(sse("message_start", { type: "message_start", message: msg }));
    res.write(sse("content_block_start", { type: "content_block_start", index: 0, content_block: { type: "text", text: "Rohit " } }));
    res.write(sse("content_block_stop", { type: "content_block_stop", index: 0 }));
    res.write(sse("content_block_start", { type: "content_block_start", index: 1, content_block: { type: "text", text: "", citations: [] } }));
    res.write(sse("content_block_delta", { type: "content_block_delta", index: 1, delta: { type: "citations_delta", citation: { type: "content_block_location", cited_text: "x", document_index: 0, document_title: "Rohit Singh portfolio", start_block_index: 6, end_block_index: 7 } } }));
    res.write(sse("content_block_delta", { type: "content_block_delta", index: 1, delta: { type: "text_delta", text: "shipped a production FastMCP server." } }));
    res.write(sse("content_block_stop", { type: "content_block_stop", index: 1 }));
    res.write(sse("message_delta", { type: "message_delta", delta: { stop_reason: "end_turn", stop_sequence: null }, usage: { output_tokens: 10 } }));
    res.write(sse("message_stop", { type: "message_stop" }));
    res.end();
  });
}).listen(8787, () => console.log("mock on 8787"));

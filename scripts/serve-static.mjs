// Serves the exported site in out/ over HTTP.
// `next start` cannot be used because next.config.mjs uses output: "export",
// and opening out/index.html straight from disk breaks the absolute /_next/ URLs.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = new URL("../out/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const port = Number(process.env.PORT) || 3000;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

const server = createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || "/").split("?")[0]);
  let path = join(root, normalize(url).replace(/^(\.\.[/\\])+/, ""));

  if (url.endsWith("/")) path = join(path, "index.html");
  else if (!extname(path)) {
    // /about-us -> /about-us/ , matching the trailing-slash export
    if (await isFile(join(path, "index.html"))) {
      res.writeHead(301, { Location: `${url}/` });
      return res.end();
    }
  }

  if (await isFile(path)) {
    res.writeHead(200, { "Content-Type": types[extname(path)] || "application/octet-stream" });
    return res.end(await readFile(path));
  }

  const notFound = join(root, "404.html");
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end((await isFile(notFound)) ? await readFile(notFound) : "Not found");
});

// If the port is taken (a dev server still running, say), step up instead of crashing.
let attempt = port;
server.on("error", (err) => {
  if (err.code === "EADDRINUSE" && attempt < port + 10) {
    console.log(`Port ${attempt} is in use, trying ${attempt + 1}...`);
    server.listen(++attempt);
    return;
  }
  throw err;
});

server.on("listening", () => {
  console.log(`Serving out/ at http://localhost:${attempt}`);
});

server.listen(attempt);

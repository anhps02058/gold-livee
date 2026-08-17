const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 3000;
const API = "https://giavang.now/api/prices";
const PUBLIC = path.join(__dirname, "public");

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {headers: {"User-Agent": "GoldLive/1.0"}}, res => {
      let body = "";
      res.on("data", c => body += c);
      res.on("end", () => {
        if (res.statusCode < 200 || res.statusCode >= 300)
          return reject(new Error(`Upstream HTTP ${res.statusCode}`));
        try { resolve(JSON.parse(body)); }
        catch { reject(new Error("Invalid upstream JSON")); }
      });
    }).on("error", reject);
  });
}

function send(res, code, type, body) {
  res.writeHead(code, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*"
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, `http://${req.headers.host}`);

  if (u.pathname === "/api/prices") {
    try {
      const q = u.searchParams.toString();
      const data = await fetchJson(`${API}${q ? "?" + q : ""}`);
      return send(res, 200, "application/json; charset=utf-8", JSON.stringify(data));
    } catch (e) {
      return send(res, 502, "application/json; charset=utf-8",
        JSON.stringify({success:false,error:e.message}));
    }
  }

  // History is provided by the same upstream endpoint via ?type=...&days=N.
  if (u.pathname === "/api/history") {
    try {
      const type = u.searchParams.get("type") || "XAUUSD";
      const days = Math.min(30, Math.max(1, Number(u.searchParams.get("days") || 1)));
      const data = await fetchJson(`${API}?type=${encodeURIComponent(type)}&days=${days}`);
      return send(res, 200, "application/json; charset=utf-8", JSON.stringify(data));
    } catch (e) {
      return send(res, 502, "application/json; charset=utf-8",
        JSON.stringify({success:false,error:e.message}));
    }
  }

  let file = path.join(PUBLIC, u.pathname === "/" ? "index.html" : u.pathname);
  if (!file.startsWith(PUBLIC)) return send(res, 403, "text/plain", "Forbidden");
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, "text/plain; charset=utf-8", "Not found");
    const ext = path.extname(file);
    const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",
      ".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8"};
    send(res, 200, types[ext] || "application/octet-stream", data);
  });
});

server.listen(PORT, () => console.log(`Gold Live: http://localhost:${PORT}`));

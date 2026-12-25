// 本地预览静态服务：node preview-server.js [port] [rootDir]
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = process.argv[3] ? path.resolve(process.argv[3]) : __dirname;
const port = Number(process.argv[2]) || 8899;
const mime = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
http.createServer((req, res) => {
  const query = req.url.split("?")[1] || "";
  const raw = /(^|&)raw=1(&|$)/.test(query);
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  const index = fs.existsSync(path.join(root, "index.html")) ? "index.html" : "Aionly-领券中心-UI改造-v0.1.html";
  const file = path.normalize(path.join(root, urlPath === "/" ? index : urlPath));
  if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    const type = raw ? "text/plain; charset=utf-8" : (mime[path.extname(file)] || "application/octet-stream");
    res.writeHead(200, { "Content-Type": type, "Content-Disposition": raw ? "inline" : "inline" });
    res.end(buf);
  });
}).listen(port, () => console.log("preview on http://localhost:" + port));

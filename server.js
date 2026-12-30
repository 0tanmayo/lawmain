const http = require('http');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const port = 3000;

const mime = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8'
};
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()'
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, securityHeaders); return res.end('Method Not Allowed'); }
  let reqPath;
  try { reqPath = decodeURI(req.url.split('?')[0]); } catch { res.writeHead(400, securityHeaders); return res.end('Bad Request'); }
  if (reqPath === '/') reqPath = '/index.html';
  let safePath = path.normalize(path.join(dir, reqPath));
  if (!safePath.startsWith(path.normalize(dir))) {
    res.writeHead(403, securityHeaders);
    return res.end('Forbidden');
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/html; charset=UTF-8' });
      return fs.createReadStream(path.join(dir, '404.html')).pipe(res);
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, { ...securityHeaders, 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(safePath).pipe(res);
  });
});

server.listen(port, () => {
  console.log(`NML Demo server live on http://localhost:${port}`);
});


const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 4173);
const maxBody = 12_000;
let writeQueue = Promise.resolve();

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/reports') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > maxBody) req.destroy();
    });
    req.on('end', async () => {
      try {
        const data = JSON.parse(body);
        const report = {
          type: String(data.type || '').trim().slice(0, 100),
          place: String(data.place || '').trim().slice(0, 180),
          details: String(data.details || '').trim().slice(0, 3000),
          createdAt: new Date().toISOString()
        };
        if (!report.type || !report.place || !report.details) {
          res.writeHead(400, { 'content-type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Please include an issue type, place, and description.' }));
        }
        writeQueue = writeQueue.then(() => fs.appendFile(path.join(root, 'reports.jsonl'), JSON.stringify(report) + '\n'));
        await writeQueue;
        res.writeHead(201, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: 'Could not save this report.' }));
      }
    });
    return;
  }

  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff' });
    return fs.createReadStream(path.join(root, 'index.html')).pipe(res);
  }
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Alloy is available on port ${port}`);
});

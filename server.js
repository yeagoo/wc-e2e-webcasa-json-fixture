const http = require('node:http');
const port = Number(process.env.PORT || 3000);
const tag = process.env.APP_TAG || 'default-tag';
const server = http.createServer((req, res) => {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html><head><meta charset="utf-8"><title>Web.Casa Git E2E</title></head><body><h1>L5-GIT-WEBCASA-JSON-OK-20261209</h1><p>APP_TAG=${tag}</p></body></html>`);
});
server.listen(port, '0.0.0.0', () => {
  console.log(`Listening on ${port}`);
});

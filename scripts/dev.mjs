// Local preview: runs worker/index.js on http://localhost:8787
import http from 'node:http';
import worker from '../worker/index.js';

const port = Number(process.env.PORT) || 8787;

http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const request = new Request(`http://localhost:${port}${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
  });
  try {
    const response = await worker.fetch(request, process.env, { waitUntil() {} });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (err) {
    console.error(err);
    res.writeHead(500).end('Internal error');
  }
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));

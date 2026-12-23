import http from 'node:http';
import { URL } from 'node:url';

const PORT = 8787;
const ALLOWED_HOSTS = new Set([
  'www.sinchew.com.my',
  'sinchew.com.my',
  'libra.enanyang.my',
  'www.enanyang.my',
  'guangming.com.my',
  'www.orientaldaily.com.my',
  'sirius.chinapress.com.my',
  'www.chinapress.com.my',
  'news.seehua.com',
  'www.malaymail.com',
  'www.nst.com.my',
  'theedgemalaysia.com',
  'cms.thesun.my',
  'www.thestar.com.my',
  'www.bharian.com.my',
  'www.hmetro.com.my',
  'mapi.sinarharian.com.my',
  'www.bing.com',
  'news.google.com',
]);

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    if (reqUrl.pathname !== '/proxy') {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
      return;
    }

    const targetParam = reqUrl.searchParams.get('url');
    if (!targetParam) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Missing url parameter' }));
      return;
    }

    const targetUrl = new URL(targetParam);
    if (!ALLOWED_HOSTS.has(targetUrl.hostname)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: `Host not allowlisted: ${targetUrl.hostname}` }));
      return;
    }

    const upstream = await fetch(targetUrl.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        Accept: 'application/json, application/xml, text/xml, text/html, */*',
      },
    });

    const body = await upstream.text();
    const contentType = upstream.headers.get('content-type') || 'text/plain; charset=utf-8';
    res.writeHead(upstream.status, { 'Content-Type': contentType });
    res.end(body);
  } catch (err) {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Proxy error' }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`MyNewz local CORS proxy listening on http://127.0.0.1:${PORT}/proxy`);
});

/* Optional local preview server. No npm install needed. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2] || 5500);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  console.error('Please use an available port from 1024 to 65535.');
  process.exit(1);
}
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
};
const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end('Method not allowed');
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    if (pathname === '/favicon.ico') { res.writeHead(204).end(); return; }
    const name = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    if (!(['index.html', 'events.html', 'travel.html', 'commercial.html', 'hospitality.html', 'styles.css', 'script.js', 'images.js', 'portfolio.js'].includes(name) || name.startsWith('assets/'))) {
      res.writeHead(404).end('Not found');
      return;
    }
    const target = resolve(root, name);
    if (!target.startsWith(root + sep) || !types[extname(target).toLowerCase()]) {
      res.writeHead(404).end('Not found');
      return;
    }
    const bytes = await readFile(target);
    res.writeHead(200, {
      'Content-Type': types[extname(target).toLowerCase()],
      'Content-Length': bytes.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch {
    res.writeHead(404).end('Not found');
  }
});
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? 'That port is already in use. Try: node preview.mjs 5501' : e.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log('Avci Studio: http://127.0.0.1:' + port + '/  (Ctrl+C to stop)'));

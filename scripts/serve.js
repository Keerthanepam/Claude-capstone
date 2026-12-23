import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const port = Number.parseInt(process.env.PORT ?? '3000', 10);

const server = http.createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method ?? '')) {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method Not Allowed');
    return;
  }

  const rawUrl = (request.url ?? '/').split('?')[0];
  let pathname;
  try {
    pathname = decodeURIComponent(rawUrl);
  } catch {
    response.writeHead(400);
    response.end('Bad Request');
    return;
  }

  if (pathname.includes('\\') || pathname.includes('%2e') || pathname.includes('%2f') || pathname.includes('%5c')) {
    response.writeHead(400);
    response.end('Bad Request');
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const filePath = path.resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  try {
    const body = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();
    const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
    response.writeHead(200, {
      'Content-Type': types[extension] ?? 'application/octet-stream',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'",
      'X-Content-Type-Options': 'nosniff'
    });
    if (request.method === 'HEAD') response.end(); else response.end(body);
  } catch (error) {
    if (error?.code === 'ENOENT') {
      response.writeHead(404);
      response.end('Not Found');
    } else {
      response.writeHead(500);
      response.end('Internal Server Error');
    }
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Accommodation search available at http://127.0.0.1:${port}`);
});

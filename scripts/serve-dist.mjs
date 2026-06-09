import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = join(process.cwd(), 'dist');
const port = Number(process.env.PORT ?? 4173);
const maxPortAttempts = 20;

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

if (!existsSync(root)) {
  console.error('dist folder not found. Run npm run build first.');
  process.exit(1);
}

function createStaticServer() {
  return createServer((request, response) => {
    const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host}`);
    const safePath = normalize(decodeURIComponent(requestUrl.pathname)).replace(/^(\.\.[/\\])+/, '');
    let filePath = join(root, safePath);

    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      filePath = join(root, 'index.html');
    }

    response.writeHead(200, {
      'Content-Type': mimeTypes[extname(filePath)] ?? 'application/octet-stream',
    });
    createReadStream(filePath).pipe(response);
  });
}

function listenOnAvailablePort(nextPort, attemptsLeft) {
  const server = createStaticServer();

  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE' && attemptsLeft > 0) {
      listenOnAvailablePort(nextPort + 1, attemptsLeft - 1);
      return;
    }

    console.error(error);
    process.exit(1);
  });

  server.listen(nextPort, '127.0.0.1', () => {
    console.log(`Skulmate preview running at http://127.0.0.1:${nextPort}`);
  });
}

listenOnAvailablePort(port, maxPortAttempts);

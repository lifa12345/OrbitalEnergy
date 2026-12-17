const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const port = 8000;
const maxBodyBytes = 2_000_000;

function sendJson(response, status, data) {
  const body = JSON.stringify(data);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  response.end(body);
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodyBytes) {
      const error = new Error('Request body is too large');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function isValidPayload(payload) {
  return payload &&
    Number.isFinite(payload.latitude) &&
    payload.latitude >= -90 && payload.latitude <= 90 &&
    Number.isFinite(payload.longitude) &&
    payload.longitude >= -180 && payload.longitude <= 180 &&
    typeof payload.start === 'string' &&
    typeof payload.end === 'string' &&
    Array.isArray(payload.records) &&
    payload.records.length > 0 &&
    payload.records.length <= 366 &&
    payload.records.every(record => record && typeof record.date === 'string');
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === 'GET' && requestUrl.pathname === '/api/health') {
    sendJson(response, 200, { status: 'ok' });
    return;
  }

  if (request.method === 'GET' &&
      (requestUrl.pathname === '/' || requestUrl.pathname === '/index.html')) {
    const indexPath = path.join(__dirname, 'index.html');
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(indexPath).pipe(response);
    return;
  }

  if (request.method !== 'POST' || requestUrl.pathname !== '/api/energy') {
    sendJson(response, 404, { error: 'Endpoint not found' });
    return;
  }

  try {
    const payload = await readJson(request);
    if (!isValidPayload(payload)) {
      sendJson(response, 400, { error: 'Invalid energy data payload' });
      return;
    }

    console.log(
      `Received ${payload.records.length} NASA POWER records for ` +
      `(${payload.latitude}, ${payload.longitude}), ${payload.start} to ${payload.end}.`
    );
    console.table(payload.records.slice(0, 5));
    if (payload.records.length > 5) {
      console.log(`... ${payload.records.length - 5} more records`);
    }

    sendJson(response, 200, { received: payload.records.length });
  } catch (error) {
    const status = error instanceof SyntaxError ? 400 : error.statusCode || 500;
    sendJson(response, status, { error: status === 400 ? 'Invalid JSON payload' : error.message });
  }
});

server.listen(port, () => {
  console.log(`Dashboard and data receiver running at http://localhost:${port}/`);
});

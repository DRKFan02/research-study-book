// Optional local server. Only the public website folder is served.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const folder = path.join(__dirname, 'website');
const types = {'.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.csv':'text/csv', '.py':'text/plain', '.R':'text/plain', '.md':'text/plain'};
const port = Number(process.env.PORT || 4173);

http.createServer((request, response) => {
  let name;
  try { name = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400); response.end('Invalid path.'); return; }
  if (name === '/') name = '/index.html';
  const file = path.resolve(folder, '.' + name);
  if (!file.startsWith(folder + path.sep)) { response.writeHead(403); response.end('Not a public file.'); return; }
  fs.readFile(file, (error, data) => {
    if (error) { response.writeHead(404); response.end('File not found.'); return; }
    response.writeHead(200, {'Content-Type':(types[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    response.end(data);
  });
}).listen(port, '127.0.0.1', () => {
  console.log('The Research Study Book: http://127.0.0.1:' + port);
  console.log('Press Ctrl+C to stop.');
});

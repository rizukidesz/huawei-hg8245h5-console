// Local server for the HG8245H5 Console: serves the dashboard files to the Tampermonkey loader
// plus a read-only Telnet bridge (POST /telnet, display commands only).
// Run: node server.js (or double-click run.cmd). No dependencies.
const http = require('http');
const fs = require('fs');
const net = require('net');
const path = require('path');
const ROOT = __dirname;
const PORT = 18745;
const BIND = process.env.LAN === '1' ? '0.0.0.0' : '127.0.0.1';
const ROUTER = process.env.ROUTER || '192.168.100.1';
function isPrivateHost(h){
  h = String(h || '').toLowerCase();
  if (h === 'localhost' || h === '::1' || h === '[::1]') return true;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (!m) return false;
  const o = m.slice(1).map(Number);
  if (o.some((x) => x > 255)) return false;
  return (o[0] === 192 && o[1] === 168) || o[0] === 10 ||
    (o[0] === 172 && o[1] >= 16 && o[1] <= 31) ||
    (o[0] === 127 && o[1] === 0 && o[2] === 0 && o[3] === 1);
}
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.md': 'text/markdown', '.png': 'image/png', '.webp': 'image/webp' };

function telClean(s) {
  return String(s).replace(/ÿ[ûüýþ][\x00-\xff]/g, '').replace(/ÿ/g, '').replace(/[^\x20-\x7e\r\n\t]/g, '');
}

// Hard whitelist: display + 1-60 safe chars. Anything else is rejected.
function telValid(cmd) {
  return typeof cmd === 'string' && /^display [A-Za-z0-9 _-]{1,60}$/.test(cmd);
}

function telnetRun(cmd, password, host) {
  return new Promise((resolve) => {
    let done = false, stage = 0, acc = '';
    const sock = net.connect({ host: (host && isPrivateHost(host)) ? host : ROUTER, port: 23, timeout: 8000 });
    sock.on('connect', () => sock.setTimeout(0));
    const timer = setTimeout(() => finish({ ok: false, error: 'bridge timeout (45 s)' }), 45000);
    function finish(r) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { sock.write('exit\n'); } catch (e) {}
      setTimeout(() => { try { sock.destroy(); } catch (e) {} }, 300);
      resolve(r);
    }
    sock.on('timeout', () => finish({ ok: false, error: 'port 23 unreachable. Turn on Telnet LAN in Device Access Control.' }));
    sock.on('error', (e) => finish({ ok: false, error: 'telnet: ' + (e.code || 'connect failed') }));
    sock.on('close', () => finish({ ok: false, error: 'telnet connection dropped' }));
    sock.on('data', (d) => {
      acc += d.toString('binary');
      if (acc.length > 200000) acc = acc.slice(-200000);
      pump();
    });
    function pump() {
      const t = telClean(acc);
      if (stage === 0 && /login:/i.test(t)) { stage = 1; acc = ''; sock.write('root\n'); }
      else if (stage === 1 && /password:/i.test(t)) {
        stage = 2;
        acc = '';
        sock.write(password + '\n');
        setTimeout(() => {
          if (stage !== 2) return;
          const tail = telClean(acc).slice(-300);
          finish({ ok: false, error: (/login:|incorrect/i.test(tail) ? 'wrong root password' : 'login timeout') });
        }, 12000);
      }
      else if (stage === 2 && (/incorrect/i.test(t) || /login:\s*$/.test(t))) {
        finish({ ok: false, error: 'wrong root password' });
      }
      else if (stage === 2 && /WAP>\s*$/.test(t)) {
        stage = 3;
        acc = '';
        sock.write(cmd + '\n');
        // settle 4 s: some output (e.g. wifi neighbor) arrives async
        setTimeout(() => {
          const out = telClean(acc).replace(/WAP>\s*$/, '').trim();
          finish({ ok: true, output: out.slice(0, 64000) });
        }, 4000);
      }
    }
    setTimeout(() => { if (stage === 0) finish({ ok: false, error: 'login prompt did not appear' }); }, 10000);
  });
}

const CF_DOWN = 'https://speed.cloudflare.com/__down?bytes=';
const CF_UP = 'https://speed.cloudflare.com/__up';
let telnetBusy = false, speedBusy = false, authFails = 0, authLockedUntil = 0;
const AUTH_MAX_FAILS = 5, AUTH_LOCK_MS = 10 * 60 * 1000;
async function speedCheck(url, init, ms) {
  try {
    const r = await fetch(url, { ...init, signal: AbortSignal.timeout(ms || 8000) });
    try { await r.body.cancel(); } catch (e) {}
    return { ok: r.ok, status: r.status, cors: r.headers.has('access-control-allow-origin') };
  } catch (e) { return { ok: false, status: 0, cors: false }; }
}
async function speedProbe() {
  const down = await speedCheck(CF_DOWN + '10000000&probe=' + Date.now(), { cache: 'no-store' });
  const up = await speedCheck(CF_UP, { method: 'POST', body: Buffer.alloc(65536) });
  return { ok: true, down, up };
}
async function streamBytes(url, init, end, cap) {
  const r = await fetch(url, init);
  if (!r.ok) throw new Error('http');
  if (!r.body) { const b = await r.arrayBuffer(); return Math.min(b.byteLength, cap); }
  const rd = r.body.getReader();
  let n = 0;
  while (Date.now() < end && n < cap) {
    const { done, value } = await rd.read();
    if (done) break;
    n += value.byteLength;
  }
  try { await rd.cancel(); } catch (e) {}
  return Math.min(n, cap);
}
async function speedDown(secs) {
  const t0 = Date.now(), end = t0 + secs * 1000;
  let bytes = 0;
  while (Date.now() < end && bytes < 120e6) {
    bytes += await streamBytes(CF_DOWN + '10000000&x=' + Date.now() + Math.random(), { signal: AbortSignal.timeout(Math.max(1000, end - Date.now())) }, end, 120e6 - bytes);
  }
  return { ok: true, bytes, ms: Date.now() - t0 };
}
async function speedUp(secs) {
  const t0 = Date.now(), end = t0 + secs * 1000;
  let bytes = 0;
  const chunk = Buffer.alloc(256 * 1024);
  while (Date.now() < end && bytes < 40e6) {
    const r = await fetch(CF_UP, { method: 'POST', body: chunk, signal: AbortSignal.timeout(Math.max(1000, end - Date.now())) });
    if (!r.ok) throw new Error('http');
    try { await r.body.cancel(); } catch (e) {}
    bytes += chunk.length;
  }
  return { ok: true, bytes, ms: Date.now() - t0 };
}
function handleSpeed(req, res, headers) {
  if (speedBusy) { res.writeHead(429, headers); res.end(JSON.stringify({ ok: false, error: 'speed test already running' })); return; }
  speedBusy = true;
  let body = '', tooBig = false, ended = false;
  req.on('close', () => { if (!ended) speedBusy = false; });
  req.on('data', (c) => {
    if (tooBig) return;
    body += c;
    if (body.length > 1024) { tooBig = true; ended = true; speedBusy = false; res.writeHead(413, headers); res.end('too big'); req.destroy(); }
  });
  req.on('end', async () => {
    ended = true;
    if (tooBig) return;
    let j = null;
    try { j = JSON.parse(body); } catch (e) {}
    const op = j && j.op;
    console.log('speed: ' + op);
    try {
      let r;
      if (op === 'probe') r = await speedProbe();
      else if (op === 'down') r = await speedDown(Math.min(10, Math.max(1, +j.secs || 6)));
      else if (op === 'up') r = await speedUp(Math.min(10, Math.max(1, +j.secs || 5)));
      else { res.writeHead(400, headers); res.end(JSON.stringify({ ok: false, error: 'unknown op' })); return; }
      res.writeHead(200, Object.assign({ 'Content-Type': 'application/json' }, headers));
      res.end(JSON.stringify(r));
    } catch (e) {
      res.writeHead(200, Object.assign({ 'Content-Type': 'application/json' }, headers));
      res.end(JSON.stringify({ ok: false, error: 'measurement failed' }));
    } finally { speedBusy = false; }
  });
}
function originOk(req) {
  const o = req.headers.origin;
  if (!o) return true;
  const m = /^https?:\/\/(\[[^\]]+\]|[^/:]+)(?::\d+)?$/.exec(o);
  return !!m && isPrivateHost(m[1]);
}
const STATIC_OK = { '/console.user.js': 1, '/loader.user.js': 1, '/loader-lan.user.js': 1, '/README.md': 1, '/preview.png': 1 };
const server = http.createServer((req, res) => {
  const origin = req.headers.origin || '';
  const headers = {
    'Access-Control-Allow-Origin': originOk(req) && origin ? origin : 'http://127.0.0.1:' + PORT,
    'Access-Control-Allow-Private-Network': 'true',
    'Vary': 'Origin',
    'Cache-Control': 'no-store'
  };
  if (req.method === 'OPTIONS') {
    res.writeHead(originOk(req) ? 204 : 403, Object.assign({ 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }, headers));
    res.end();
    return;
  }
  let p;
  try { p = decodeURIComponent(String(req.url || '/').split('?')[0]); }
  catch (e) { res.writeHead(400, headers); res.end('bad url'); return; }
  if (p.indexOf('\0') >= 0) { res.writeHead(400, headers); res.end('bad url'); return; }
  if (req.method === 'POST' && (p === '/telnet' || p === '/speed') && !originOk(req)) {
    res.writeHead(403, headers); res.end(JSON.stringify({ ok: false, error: 'origin rejected' })); return;
  }
  if (req.method === 'POST' && (p === '/telnet' || p === '/speed')) {
    const ct = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (ct !== 'application/json') { res.writeHead(403, headers); res.end(JSON.stringify({ ok: false, error: 'content-type rejected' })); return; }
  }
  if (req.method === 'POST' && p === '/telnet') {
    if (authLockedUntil && Date.now() >= authLockedUntil) { authFails = 0; authLockedUntil = 0; }
    if (Date.now() < authLockedUntil) { res.writeHead(429, headers); res.end(JSON.stringify({ ok: false, error: 'Too many wrong passwords. Try again in 10 minutes.' })); return; }
    if (telnetBusy) { res.writeHead(429, headers); res.end(JSON.stringify({ ok: false, error: 'bridge busy, retry shortly' })); return; }
    telnetBusy = true;
    let body = '', tooBig = false, ended = false;
    req.on('close', () => { if (!ended) telnetBusy = false; });
    req.on('data', (c) => {
      if (tooBig) return;
      body += c;
      if (body.length > 8192) { tooBig = true; ended = true; telnetBusy = false; res.writeHead(413, headers); res.end('too big'); req.destroy(); }
    });
    req.on('end', async () => {
      ended = true;
      if (tooBig) return;
      let j = null;
      try { j = JSON.parse(body); } catch (e) {}
      const cmd = j && typeof j.cmd === 'string' ? j.cmd.trim().replace(/\s+/g, ' ') : '';
      const pw = j && typeof j.password === 'string' ? j.password : '';
      const bad = (code, msg) => { telnetBusy = false; res.writeHead(code, headers); res.end(JSON.stringify({ ok: false, error: msg })); };
      if (!telValid(cmd)) return bad(400, 'command rejected (display only …)');
      if (!pw || pw.length > 64 || /[\r\n]/.test(pw)) return bad(400, 'password empty or invalid');
      const effHost = (j && typeof j.host === 'string' && isPrivateHost(j.host)) ? j.host : ROUTER;
      console.log('telnet: ' + cmd + ' @ ' + effHost);
      try {
        const r = await telnetRun(cmd, pw, effHost);
        if (!r.ok && r.error === 'wrong root password') {
          authFails++;
          console.log('telnet auth failed x' + authFails);
          if (authFails >= AUTH_MAX_FAILS) {
            authLockedUntil = Date.now() + AUTH_LOCK_MS;
            res.writeHead(429, Object.assign({ 'Content-Type': 'application/json' }, headers));
            res.end(JSON.stringify({ ok: false, error: 'Too many wrong passwords. Try again in 10 minutes.' }));
            return;
          }
          await new Promise((rd) => setTimeout(rd, 2000));
        } else if (r.ok) {
          authFails = 0;
        }
        res.writeHead(200, Object.assign({ 'Content-Type': 'application/json' }, headers));
        res.end(JSON.stringify(r));
      } catch (e) {
        res.writeHead(500, headers);
        res.end(JSON.stringify({ ok: false, error: 'bridge failed' }));
      } finally { telnetBusy = false; }
    });
    return;
  }
  if (req.method === 'POST' && p === '/speed') { handleSpeed(req, res, headers); return; }
  if (req.method !== 'GET') { res.writeHead(404, headers); res.end('nf'); return; }
  let rel = p === '/' ? '/README.md' : p;
  if (rel === '/konsol.user.js') { console.log('deprecated: reinstall loader'); rel = '/console.user.js'; }
  if (!STATIC_OK[rel]) { res.writeHead(404, headers); res.end('nf'); return; }
  fs.readFile(path.join(ROOT, rel), (e, b) => {
    if (e) { res.writeHead(404, headers); res.end('nf'); return; }
    res.writeHead(200, Object.assign({ 'Content-Type': MIME[path.extname(rel)] || 'application/octet-stream' }, headers));
    res.end(b);
  });
});
server.on('error', (e) => {
  if (e && e.code === 'EADDRINUSE') console.error('Port ' + PORT + ' is already in use. Close the other console server first.');
  else console.error('Server failed: ' + (e && e.message ? e.message : e));
  process.exit(1);
});
server.listen(PORT, BIND, () => {
  console.log('Console server running (Ctrl+C to stop)' + (BIND === '127.0.0.1' ? ', loopback only. For phone access use run-lan.cmd.' : '. Phone must be on the same WiFi as the PC:'));
  try {
    const h = require('crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'console.user.js'))).digest('hex');
    console.log('  Loader PIN (userscript SHA-256): ' + h);
  } catch (e) {}
  console.log('  This PC : http://127.0.0.1:' + PORT);
  if (BIND !== '127.0.0.1') try {
    const nets = require('os').networkInterfaces();
    Object.keys(nets).forEach(n => nets[n].forEach(a => {
      if (a.family === 'IPv4' && !a.internal) console.log('  LAN (' + n + '): http://' + a.address + ':' + PORT);
    }));
  } catch (e) {}
});

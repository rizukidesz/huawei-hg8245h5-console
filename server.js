// Local server for the HG8245H5 Console: serves the dashboard files to the Tampermonkey loader
// plus a read-only Telnet bridge (POST /telnet, display commands only).
// Run: node server.js (or double-click jalan.cmd). No dependencies.
const http = require('http');
const fs = require('fs');
const net = require('net');
const path = require('path');
const ROOT = __dirname;
const PORT = 18745;
const ROUTER = process.env.ROUTER || '192.168.100.1';
function isPrivateHost(h){ return /^(?:192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|127\.0\.0\.1|localhost)$/.test(h); }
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

const TACH_DOWN = 'https://toolbox.tachyon.net.id/speedtest/downloading';
const TACH_UP = 'https://toolbox.tachyon.net.id/speedtest/upload';
const OOKLA_LAT = 'http://speedtest.tachyon.net.id:8080/speedtest/latency.txt';
async function speedCheck(url, init, ms) {
  try {
    const r = await fetch(url, { ...init, signal: AbortSignal.timeout(ms || 8000) });
    try { await r.arrayBuffer(); } catch (e) {}
    return { ok: r.ok, status: r.status, cors: r.headers.has('access-control-allow-origin') };
  } catch (e) { return { ok: false, status: 0, cors: false }; }
}
async function speedProbe() {
  const down = await speedCheck(TACH_DOWN + '?probe=' + Date.now(), { cache: 'no-store' });
  const up = await speedCheck(TACH_UP, { method: 'POST', body: Buffer.alloc(65536) });
  const ookla = await speedCheck(OOKLA_LAT, {});
  return { ok: true, down, up, ookla };
}
async function speedDown(secs) {
  const t0 = Date.now(), end = t0 + secs * 1000;
  let bytes = 0;
  while (Date.now() < end && bytes < 120e6) {
    const r = await fetch(TACH_DOWN + '?x=' + Date.now() + Math.random(), { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error('http');
    bytes += (await r.arrayBuffer()).byteLength;
  }
  return { ok: true, bytes, ms: Date.now() - t0 };
}
async function speedUp(secs) {
  const t0 = Date.now(), end = t0 + secs * 1000;
  let bytes = 0;
  const chunk = Buffer.alloc(256 * 1024);
  while (Date.now() < end && bytes < 40e6) {
    const r = await fetch(TACH_UP, { method: 'POST', body: chunk, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error('http');
    await r.text();
    bytes += chunk.length;
  }
  return { ok: true, bytes, ms: Date.now() - t0 };
}
function handleSpeed(req, res, headers) {
  let body = '', tooBig = false;
  req.on('data', (c) => {
    if (tooBig) return;
    body += c;
    if (body.length > 1024) { tooBig = true; res.writeHead(413, headers); res.end('too big'); req.destroy(); }
  });
  req.on('end', async () => {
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
    }
  });
}
function originOk(req) {
  const o = req.headers.origin;
  if (!o) return true;
  const m = /^https?:\/\/([^/:]+)(?::\d+)?$/.exec(o);
  return !!m && isPrivateHost(m[1]);
}
http.createServer((req, res) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Private-Network': 'true',
    'Cache-Control': 'no-store'
  };
  if (req.method === 'OPTIONS') {
    res.writeHead(204, Object.assign({ 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }, headers));
    res.end();
    return;
  }
  let p;
  try { p = decodeURIComponent(String(req.url || '/').split('?')[0]); }
  catch (e) { res.writeHead(400, headers); res.end('bad url'); return; }
  if (req.method === 'POST' && (p === '/telnet' || p === '/speed') && !originOk(req)) {
    res.writeHead(403, headers); res.end(JSON.stringify({ ok: false, error: 'origin rejected' })); return;
  }
  if (req.method === 'POST' && p === '/telnet') {
    let body = '', tooBig = false;
    req.on('data', (c) => {
      if (tooBig) return;
      body += c;
      if (body.length > 8192) { tooBig = true; res.writeHead(413, headers); res.end('too big'); req.destroy(); }
    });
    req.on('end', async () => {
      if (tooBig) return;
      let j = null;
      try { j = JSON.parse(body); } catch (e) {}
      const cmd = j && typeof j.cmd === 'string' ? j.cmd.trim().replace(/\s+/g, ' ') : '';
      const pw = j && typeof j.password === 'string' ? j.password : '';
      if (!telValid(cmd)) { res.writeHead(400, headers); res.end(JSON.stringify({ ok: false, error: 'command rejected (display only …)' })); return; }
      if (!pw || pw.length > 64 || /[\r\n]/.test(pw)) { res.writeHead(400, headers); res.end(JSON.stringify({ ok: false, error: 'password empty or invalid' })); return; }
      console.log('telnet: ' + cmd);
      try {
        const r = await telnetRun(cmd, pw, j && typeof j.host === 'string' ? j.host : '');
        res.writeHead(200, Object.assign({ 'Content-Type': 'application/json' }, headers));
        res.end(JSON.stringify(r));
      } catch (e) {
        res.writeHead(500, headers);
        res.end(JSON.stringify({ ok: false, error: 'bridge failed' }));
      }
    });
    return;
  }
  if (req.method === 'POST' && p === '/speed') { handleSpeed(req, res, headers); return; }
  const file = path.normalize(path.join(ROOT, p === '/' ? '/README.md' : p));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403, headers); res.end('no'); return; }
  fs.readFile(file, (e, b) => {
    if (e) { res.writeHead(404, headers); res.end('nf'); return; }
    res.writeHead(200, Object.assign({ 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' }, headers));
    res.end(b);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log('Console server running (Ctrl+C to stop). Phone must be on the same WiFi as the PC:');
  console.log('  This PC : http://127.0.0.1:' + PORT);
  try {
    const nets = require('os').networkInterfaces();
    Object.keys(nets).forEach(n => nets[n].forEach(a => {
      if (a.family === 'IPv4' && !a.internal) console.log('  LAN (' + n + '): http://' + a.address + ':' + PORT);
    }));
  } catch (e) {}
});

// ==UserScript==
// @name        HG8245H5 Console (LAN loader)
// @namespace   rizki.hg8245h5
// @version     1.3.0
// @description Load the HG8245H5 Console from the LAN server (for phones). Code runs only when its SHA-256 matches the PIN. Set SRC to the PC LAN address.
// @match       http://192.168.100.1/*
// @match       https://192.168.100.1/*
// @match       http://192.168.18.1/*
// @match       https://192.168.18.1/*
// @grant       none
// @noframes
// @run-at      document-start
// ==/UserScript==

(function () {
'use strict';
var SRC = 'http://192.168.1.100:18745/console.user.js';
// SHA-256 of console.user.js. server.js prints this value at
// start; sync the PIN after the userscript changes, then save the loader again.
var PIN = '0c7e967410963b0b3c7a0ac8e74fab6b92f733a260ac766d4f1a51be427861df';
function sha256hex(bytes) {
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
  var len = bytes.length, total = ((len + 9 + 63) >> 6) << 6, t, off;
  var buf = new Uint8Array(total);
  buf.set(bytes);
  buf[len] = 0x80;
  var dv = new DataView(buf.buffer);
  dv.setUint32(total - 4, len * 8, false);
  var w = new Uint32Array(64);
  for (off = 0; off < total; off += 64) {
    for (t = 0; t < 16; t++) w[t] = dv.getUint32(off + t * 4, false);
    for (t = 16; t < 64; t++) {
      var s0 = rr(w[t - 15], 7) ^ rr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      var s1 = rr(w[t - 2], 17) ^ rr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
    }
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (t = 0; t < 64; t++) {
      var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[t] + w[t]) | 0;
      var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      var mj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
}
function verNewer(a, b) {
  var pa = String(a || '').split('.'), pb = String(b || '').split('.');
  for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
    var na = parseInt(pa[i] || '0', 10), nb = parseInt(pb[i] || '0', 10);
    if (isNaN(na) || isNaN(nb)) return false;
    if (na !== nb) return na > nb;
  }
  return false;
}
function notice(tries, text) {
  tries = tries || 0;
  var done = false;
  function card(doc) {
    if (doc.getElementById('hgconsole-down')) return;
    var d = doc.createElement('div');
    d.id = 'hgconsole-down';
    d.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#141a20;color:#d8e1e8;border:1px solid #e5a13d;border-radius:10px;padding:12px 16px;font:14px/1.5 sans-serif;max-width:340px;box-shadow:0 4px 16px rgba(0,0,0,.4)';
    d.textContent = text || 'Console server unreachable. Check same WiFi, run.cmd running on the PC, and SRC = the PC LAN address.';
    (doc.body || doc.documentElement).appendChild(d);
    done = true;
  }
  if (document.body && document.body.tagName !== 'FRAMESET') card(document);
  try {
    for (var i = 0; i < window.frames.length; i++) {
      try {
        var fdoc = window.frames[i].document;
        if (!fdoc || !fdoc.body || fdoc.body.tagName === 'FRAMESET') continue;
        var href = '';
        try { href = fdoc.location.href; } catch (e) {}
        if (href === 'about:blank') continue;
        card(fdoc);
      } catch (e) {}
    }
  } catch (e) {}
  if (!done && tries < 20) setTimeout(function () { notice(tries + 1, text); }, 500);
}
var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
if (ctl) setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 6000);
fetch(SRC + '?_=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined }).then(function (r) {
  if (!r.ok) throw new Error('http ' + r.status);
  if (!r.body || !r.body.getReader) return r.arrayBuffer();
  var rd = r.body.getReader(), parts = [], total = 0;
  function step() {
    return rd.read().then(function (x) {
      if (x.done) { var out = new Uint8Array(total), off = 0; parts.forEach(function (p) { out.set(p, off); off += p.length; }); return out.buffer; }
      total += x.value.byteLength;
      if (total > 2097152) { try { rd.cancel(); } catch (e) {} throw new Error('too big'); }
      parts.push(x.value);
      return step();
    });
  }
  return step();
}).then(function (buf) {
  var bytes = new Uint8Array(buf);
  var got = '';
  try { got = sha256hex(bytes); } catch (e) {}
  if (got !== PIN) {
    var t = 'Console code rejected: hash does not match the loader PIN. Received hash: ' + (got || 'failed to compute') + '. Reinstall this loader from ' + SRC.slice(0, SRC.lastIndexOf('/')) + '/loader-lan.user.js, then reload the page.';
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { notice(0, t); });
    else notice(0, t);
    return;
  }
  var code = '';
  try { code = new TextDecoder('utf-8').decode(bytes); } catch (e) { code = ''; }
  if (!code) { notice(0, 'Console code unreadable (not UTF-8).'); return; }
  var seenMax = '';
  try { seenMax = localStorage.getItem('hgconsole-maxver') || ''; } catch (e) { seenMax = ''; }
  var gotVer = (/var CONSOLE_VER = '([^']+)'/.exec(code) || [])[1] || '';
  if (seenMax && gotVer && verNewer(seenMax, gotVer)) {
    notice(0, 'Console update rejected: version ' + gotVer + ' is older than ' + seenMax + ' already seen. Reinstall the loader from ' + SRC.slice(0, SRC.lastIndexOf('/')) + '.');
    return;
  }
  try { if (gotVer && (!seenMax || verNewer(gotVer, seenMax))) localStorage.setItem('hgconsole-maxver', gotVer); } catch (e) {}
  try { window.__HGCONSOLE_SERVER = SRC.slice(0, SRC.lastIndexOf('/')); } catch (e) {}
  var s = document.createElement('script');
  s.textContent = code;
  (document.head || document.documentElement).appendChild(s);
}).catch(function () {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { notice(0); });
  else notice(0);
});
})();

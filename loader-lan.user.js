// ==UserScript==
// @name        HG8245H5 Console (LAN loader)
// @namespace   rizki.hg8245h5
// @version     1.0.0
// @description Load the HG8245H5 Console from the LAN server (for phones). Set SRC to the PC LAN address.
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
var SRC = 'http://192.168.1.100:18745/konsol.user.js';
function notice(tries) {
  tries = tries || 0;
  var done = false;
  function card(doc) {
    if (doc.getElementById('hgkonsol-down')) return;
    var d = doc.createElement('div');
    d.id = 'hgkonsol-down';
    d.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#141a20;color:#d8e1e8;border:1px solid #e5a13d;border-radius:10px;padding:12px 16px;font:14px/1.5 sans-serif;max-width:340px;box-shadow:0 4px 16px rgba(0,0,0,.4)';
    d.textContent = 'Console server unreachable. Check same WiFi, jalan.cmd running on the PC, and SRC = the PC LAN address.';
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
  if (!done && tries < 20) setTimeout(function () { notice(tries + 1); }, 500);
}
fetch(SRC + '?_=' + Date.now(), { cache: 'no-store' }).then(function (r) {
  if (!r.ok) throw new Error('http ' + r.status);
  return r.text();
}).then(function (code) {
  try { window.__HGKONSOL_SERVER = SRC.slice(0, SRC.lastIndexOf('/')); } catch (e) {}
  var s = document.createElement('script');
  s.textContent = code;
  (document.head || document.documentElement).appendChild(s);
}).catch(function () {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { notice(0); });
  else notice(0);
});
})();

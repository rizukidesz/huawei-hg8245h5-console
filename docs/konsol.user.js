// ==UserScript==
// @name        HG8245H5 Console
// @namespace   rizki.hg8245h5
// @version     2.0.0
// @description Moved. Reinstall the console from the project page.
// @match       http://192.168.100.1/*
// @match       https://192.168.100.1/*
// @match       http://192.168.18.1/*
// @match       https://192.168.18.1/*
// @updateURL   https://rizukidesz.github.io/huawei-hg8245h5-console/konsol.user.js
// @downloadURL https://rizukidesz.github.io/huawei-hg8245h5-console/konsol.user.js
// @grant       none
// @noframes
// @run-at      document-idle
// ==/UserScript==

(function () {
'use strict';
var PAGE = 'https://rizukidesz.github.io/huawei-hg8245h5-console/';
function card() {
  if (!document.body || document.getElementById('hgconsole-moved')) return;
  var d = document.createElement('div');
  d.id = 'hgconsole-moved';
  d.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#141a20;color:#d8e1e8;border:1px solid #e5a13d;border-radius:10px;padding:12px 16px;font:14px/1.5 sans-serif;max-width:360px';
  d.textContent = 'HG8245H5 Console moved. Reinstall it from ';
  var a = document.createElement('a');
  a.href = PAGE;
  a.textContent = PAGE;
  a.style.color = '#3ddc84';
  d.appendChild(a);
  document.body.appendChild(d);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', card);
else card();
})();

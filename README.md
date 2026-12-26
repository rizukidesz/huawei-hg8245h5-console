# HG8245H5 Console

A modern dashboard that replaces the stock web UI of the Huawei HG8245H5 router,
delivered as a userscript. It runs on top of the router page, reuses the same login
session, and needs no cloud server. The router IP is detected automatically from the
page, so it works at any router address.

![Preview](preview.png)

## Device and firmware

Tuned for the **Huawei HG8245H5** family (reference firmware V5R019C00S105, 2018).
What is firmware-specific is the **set of page paths** it reads and writes, not the
IP. On other Huawei models or firmware some features may come up empty because the
paths differ. The IP address itself is free: detected from `location`.

The UI is in English.

## How it works

The script is not pasted in once and done. Two modes:

1. **Standalone (easiest).** Install `konsol.user.js` in a userscript manager, open
   the router page, and the console appears. The core features (status, Wi-Fi, DNS,
   DHCP, firewall, diagnostics, config audit) work without any server because the
   router requests are same-origin.
2. **Bridge (optional, for extra features).** Run `jalan.cmd` on a PC (Node
   required). It starts a local server, `server.js`, on port 18745 that bridges
   **read-only Telnet** (WAP CLI) and a **speed test**, and also serves the console
   to the loader so it auto-updates on every reload. For phones, the server is
   exposed on the LAN and `loader-lan.user.js` is used with the PC's LAN address.

## Install

**Standalone:**
1. Install one userscript manager: Tampermonkey or Violentmonkey (Chrome/Edge/
   Firefox), Greasemonkey or FireMonkey (Firefox), or Userscripts (Safari). The same
   script works in all of them.
2. Install `konsol.user.js` (one click from the project website, or paste its
   contents into a new userscript).
3. Open the router page (for example `http://192.168.100.1`). The console loads
   automatically.

**Bridge (Telnet, speed test, phone):**
1. Install `loader.user.js` instead of the console directly.
2. Double-click `jalan.cmd` (Node required, once per boot). Keep its window open
   while you use the console.
3. Open the router page. The console loads, always the latest code from the local
   server.

The default `@match` covers `192.168.100.1` and `192.168.18.1`. If your router lives
at another address, add your own `@match` in the userscript manager. The server reads
the router host from the client and only allows private addresses.

## Features

Status and device overview, Wi-Fi per radio plus a Wi-Fi QR code, diagnostics with a
speed test and a debug-log timeline, advanced (MAC filter, static DHCP, DMZ),
network (DNS, port mapping, firewall, advanced WLAN, parental control, DDNS, UPnP,
ACL), system (WAN, optics, VoIP, time, accounts), a security audit, device labels,
light and dark themes, a command palette, optical-signal history, and a config lab
(decrypts encrypted fields and full encrypted configs, 100% in the browser).

## Security and disclaimer

- Credentials and router data stay between the browser, the router, and (when used) a
  local server on your own PC.
- The speed test does reach the internet, and only when you start it. It measures
  against Cloudflare (`speed.cloudflare.com`), with jsDelivr as a fallback. They see
  your public IP, but no router data is sent.
- This is a router admin tool. Use it only on hardware you own. A wrong setting can
  drop your internet or lock the router.
- Decrypted config output contains plaintext passwords. Do not share it in chats or
  on the web.
- MIT licensed. See `LICENSE`.

## Attribution

Protocols were mapped from open-source research. The full list is inside the console
(Help > Attribution).

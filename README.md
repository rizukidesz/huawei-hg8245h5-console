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
2. Install `konsol.user.js` (one click from the project website,
   `https://rizukidesz.github.io/huawei-hg8245h5-console/`, or paste its
   contents into a new userscript).
3. Open the router page (for example `http://192.168.100.1`). The console loads
   automatically.

**Bridge (Telnet, speed test, phone):**
1. Double-click `jalan.cmd` (Node required, once per boot). Keep its window open
   while you use the console.
2. Install the loader from the running server instead of the console directly:
   - This PC: open `http://127.0.0.1:18745/loader.user.js` in the browser and
     let the userscript manager install it.
   - Phone on the same WiFi: open `http://<PC-LAN-IP>:18745/loader-lan.user.js`
     (replace `<PC-LAN-IP>` with the address `jalan.cmd` prints, e.g.
     `http://192.168.100.5:18745/loader-lan.user.js`).
3. Open the router page. The console loads, always the latest code from the local
   server.

The LAN loader ships with a placeholder address (`http://192.168.1.100:18745/…`)
that does not work as-is. Before installing it on the phone, edit two lines at
the top of `loader-lan.user.js` in the userscript manager:
1. `SRC` must be the PC address `jalan.cmd` prints, e.g.
   `var SRC = 'http://192.168.100.5:18745/konsol.user.js';`
2. `PIN` must equal the SHA-256 that `server.js` prints at start
   (`Loader PIN (userscript SHA-256): …`).

The default `@match` covers `192.168.100.1` and `192.168.18.1`. If your router lives
at another address, add your own `@match` in the userscript manager. The server reads
the router host from the client and only allows private addresses.

## Loader PIN

Both loaders verify the console before running it: they hash the downloaded
`konsol.user.js` (SHA-256) and run it only when the hash matches the `PIN`
stored in the loader. After every change to `konsol.user.js`:
1. Restart `server.js` (`jalan.cmd`) and copy the fresh `Loader PIN` value it
   prints.
2. Paste it as `PIN` in `loader.user.js` and `loader-lan.user.js`.
3. Reinstall both loaders in the userscript manager.
Skip this and the console refuses to load with a hash-mismatch card.

## Server endpoints

`server.js` serves static files plus two JSON bridges (POST):

| Method | Path | Purpose |
| ------ | ---- | ------- |
| GET | `/` | This README |
| GET | `/konsol.user.js` | The console (hashed by the loaders) |
| GET | `/loader.user.js`, `/loader-lan.user.js` | Loaders for install |
| GET | `/README.md`, `/preview.png` | Docs and screenshot |
| POST | `/telnet` | Read-only Telnet bridge (`display …` commands only) |
| POST | `/speed` | Speed test (`probe`, `down`, `up`) measured from the PC |

Any other path returns 404. Only one Telnet and one speed test run at a time
(extra calls get 429).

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
- On every boot and overview load the console looks up the public IP via
  `ipapi.co` (fallback `api.ipify.org`) to show it next to the WAN IP. They see
  your public IP, but no router data is sent. The Re-check button repeats it.
- This is a router admin tool. Use it only on hardware you own. A wrong setting can
  drop your internet or lock the router.
- Decrypted config output contains plaintext passwords. Do not share it in chats or
  on the web.
- MIT licensed. See `LICENSE`.

## Attribution

Protocols were mapped from open-source research. The full list is inside the console
(Help > Attribution).

## Deploy copy

`docs/konsol.user.js` is a byte-identical deploy copy of `konsol.user.js` used
by the project website (`https://rizukidesz.github.io/huawei-hg8245h5-console/`).
Copy it again on every release and verify with `cmp`.

## Version history

- 1.28.0: PIN-verified loaders, read-back verification on every save, profile
  schema validation, fetch timeouts, full English UI.
- 1.26.1: previous public release.

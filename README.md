# HG8245H5 Console

A modern dashboard that replaces the stock web UI of the Huawei HG8245H5 router.
It runs as a userscript on top of the router page, reuses the same login session,
and needs no cloud server. The router IP is detected from the page, so it works
at any router address.

![Preview](preview.png)

## Status

| Item | Value |
| ---- | ----- |
| Version | 2.0.0 |
| Reference firmware | V5R019C00S105 (2018) |
| License | MIT, see `LICENSE` |

## How it works

Two modes. Standalone covers the core: status, Wi-Fi, DNS, DHCP, firewall,
diagnostics, and the config audit work without any server because the router
requests are same-origin. The bridge adds read-only Telnet (WAP CLI) and a speed
test, and it serves the console code to the loaders so they always run the
latest copy.

```mermaid
flowchart LR
    page[Router page] --> loader[Loader]
    loader -- GET code, check PIN --> server[Local server on port 18745]
    server -- console code --> loader
    loader -- run in page --> page
    page -- same-origin reads --> page
```

What is firmware-specific is the set of page paths it reads and writes, not the
IP. On other Huawei models or firmware some features may come up empty because
the paths differ. The UI is in English.

## Tab tour

(highlights)

- Overview: devices online, WAN status, optics, and availability history.
- WiFi: settings per radio, connected clients, nearby access points, QR code.
- Diagnostics: connection checks, device self-test, speed test, debug log.
- Advanced: MAC filter, static DHCP, lease list, DMZ.
- Network: DNS, port mapping, firewall, WLAN settings, parental control, DDNS,
  UPnP, ONT auth, profiles, access control.
- System: WAN, optics, VoIP, time, accounts, firmware, config file.
- Super-admin: read-only WAP CLI over Telnet, WiFi signal details.
- Help: ISP report template, support info, lab endpoint scan, attribution.

## Install

You need a userscript manager first: Tampermonkey or Violentmonkey
(Chrome, Edge, Firefox), Greasemonkey or FireMonkey (Firefox), or Userscripts
(Safari). The same script works in all of them.

**Standalone (easiest):**

1. Install `console.user.js`. One click from the project site,
   `https://rizukidesz.github.io/huawei-hg8245h5-console/`, or paste its
   contents into a new userscript.
2. Open the router page (for example `http://192.168.100.1`). The console loads
   automatically.

   The default `@match` covers `192.168.100.1` and `192.168.18.1`. If your router
   lives at another address, add your own `@match` in the userscript manager.

**Bridge (Telnet, speed test, phone):**

1. Double-click `run.cmd` (Node 18+ required, once per boot). Keep its window open
   while you use the console.
2. Install the loader from the running server instead of the console directly:
   - This PC: open `http://127.0.0.1:18745/loader.user.js` in the browser and
     let the userscript manager install it.
   - Phone on the same WiFi: open `http://<PC-LAN-IP>:18745/loader-lan.user.js`
     (replace `<PC-LAN-IP>` with the address `run.cmd` prints, e.g.
     `http://192.168.100.5:18745/loader-lan.user.js`).
3. Open the router page. The console loads, always the latest code from the
   local server.

The LAN loader ships with a placeholder address (`http://192.168.1.100:18745/`)
that does not work as-is. Before installing it on the phone, edit two lines at
the top of `loader-lan.user.js` in the userscript manager:

1. `SRC` must be the PC address `run.cmd` prints, e.g.
   `var SRC = 'http://192.168.100.5:18745/console.user.js';`
2. `PIN` must equal the SHA-256 that `server.js` prints at start
   (`Loader PIN (userscript SHA-256): …`).

The default `@match` covers `192.168.100.1` and `192.168.18.1`. If your router
lives at another address, add your own `@match` in the userscript manager. The
server reads the router host from the client and only allows private addresses.

## Loader PIN

Both loaders verify the console before running it: they hash the downloaded
`console.user.js` (SHA-256) and run it only when the hash matches the `PIN`
stored in the loader. After every change to `console.user.js`:

1. Restart `server.js` (`run.cmd`) and copy the fresh `Loader PIN` value it
   prints.
2. Paste it as `PIN` in `loader.user.js` and `loader-lan.user.js`.
3. Reinstall both loaders in the userscript manager.

Skip this and the console refuses to load with a hash-mismatch card that tells
you to reinstall the loader from the server URL.

## Security

- The loaders run the console only when its SHA-256 matches the PIN. A mismatch
  shows a card instead of running the code.
- The Telnet bridge accepts `display` commands only, a strict pattern (display + 1-60 safe chars),
  and one call at a time. It cannot change router settings.
- The server only talks to private router addresses. A public host in a request
  falls back to the default router address.
- The server binds to all local interfaces so phones can reach it. Anyone on
  your LAN can fetch the console code and run the speed test. The Telnet bridge
  still needs your root password on every call, and the console never stores
  that password.
- Decrypted config output contains plaintext passwords. Do not share it in
  chats or on the web.
- This is a router admin tool. Use it only on hardware you own. A wrong setting
  can drop your internet or lock the router.

## Privacy

- Credentials and router data stay between the browser, the router, and (when
  used) the local server on your own PC.
- Two features reach the internet. The speed test measures against Cloudflare
  (`speed.cloudflare.com`, with jsDelivr as a fallback), and only when you
  start it. On boot (and whenever the overview needs it) the console looks up the public IP
  via `ipapi.co` (fallback `api.ipify.org`) to show it next to the WAN IP; the
  Re-check button repeats it. Those services see your public IP, but no router
  data is sent.

## Migrating from v1

> Version 2.0 renames files and stored settings (full list in Version history),
> so update once: remove the previous userscript and loaders from your manager,
> install the v2 console or loaders, and start the server with `run.cmd`.
> Labels, theme, and history move over on the first run. The previous server
> path keeps working until v3 and logs a deprecation note, and an old
> installed copy shows a card that points to the reinstall page.

## File map

- `console.user.js`: the console.
- `loader.user.js`, `loader-lan.user.js`: PIN-checked loaders for PC and phone.
- `server.js`: local bridge (Telnet, speed test, file server).
- `run.cmd`: starts `server.js` on Windows.
- `README.md`, `LICENSE`, `preview.png`: docs and screenshot.
- `docs/`: project site (`index.html`, `preview.png`), the deploy copy
  (`console.user.js`), and a small stub under the previous file name that shows
  remaining v1 installs a reinstall card.

## Server endpoints

`server.js` serves static files plus two JSON bridges (POST):

| Method | Path | Purpose |
| ------ | ---- | ------- |
| GET | `/` | This README |
| GET | `/console.user.js` | The console (hashed by the loaders) |
| GET | `/loader.user.js`, `/loader-lan.user.js` | Loaders for install |
| GET | `/README.md`, `/preview.png` | Docs and screenshot |
| POST | `/telnet` | Read-only Telnet bridge (`display …` commands only; settles 4 s, output cut at 64 KB) |
| POST | `/speed` | Speed test (`probe`, `down`, `up`) measured from the PC |

Any other path returns 404. Only one Telnet and one speed test run at a time
(extra calls get 429).

## Attribution

Protocols were mapped from open-source research. The full list is inside the
console (Help > Attribution).

## Deploy copy

`docs/console.user.js` is a byte-identical deploy copy of `console.user.js`
used by the project website
(`https://rizukidesz.github.io/huawei-hg8245h5-console/`). Copy it again on
every release and verify with `cmp`.

## Version history

- 2.0.0: breaking, reinstall once. Full English rename: `konsol.user.js` to
  `console.user.js`, `jalan.cmd` to `run.cmd`, `hgkonsol-*` storage keys to
  `hgconsole-*`, tab keys translated (`ringkasan` to `overview`, `diagnosis`
  to `diagnostics`, `lanjut` to `advanced`, `jaringan` to `network`, `sistem`
  to `system`, `bantuan` to `help`; sub keys `koneksi`, `sewa`, `waktu`,
  `akun`, `ahli`, `tentang`, and `sinyal` translated too). Stored settings
  migrate on the first boot. The server keeps the previous console path as a
  deprecated alias, and a stub under the previous name shows remaining v1
  installs a reinstall card.
- 1.28.0: PIN-verified loaders, read-back verification on every save, profile
  schema validation, fetch timeouts, full English UI.
- 1.26.1: previous public release.

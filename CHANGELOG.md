# Changelog

All notable changes to this project. Dates are release dates (UTC+7).

## [Unreleased]

### Added

- Loader version anti-rollback: verified code older than the last run is
  rejected with a reinstall card.
- `CHANGELOG.md` and `CONTRIBUTING.md`; roadmap in the README.
- LAN opt-in: server binds loopback by default, `run-lan.cmd` (`LAN=1`) enables
  WiFi access; Telnet bridge locks 10 minutes after 5 wrong passwords.

### Fixed

- Audit round 2: 43 fixes (Telnet connect timeout, static method gate, speedUp
  time budget, IPv6 localhost, octet validation, JSON gate on POST bridges,
  auth-failure delay, log redisplay, lab race guard, WPS stuck button, verify
  correctness across writers, draft loss, profile validation, history
  sanitizing, speed server backoff, docs accuracy).
- Audit round 3: writer logic (UPnP token per write, WiFi auth verify, DMZ
  domain match, speed generation, reboot timers, DHCP/firewall fresh reads),
  UI copy and accessibility (palette focus trap, eye-toggle labels, 60+ copy
  fixes, touch targets), runtime null guards.

## [2.0.0] - 2026-12-28

Breaking: reinstall once (console or loaders, plus `run.cmd`).

### Changed

- Full English rename: `konsol.user.js` to `console.user.js`, `jalan.cmd` to
  `run.cmd`, `hgkonsol-*` storage keys to `hgconsole-*`, tab keys translated
  (`overview`, `diagnostics`, `advanced`, `network`, `system`, `help`; sub keys
  translated too).
- Stored settings migrate on the first boot; the server keeps the previous
  console path as a deprecated alias until v3; a stub under the previous name
  shows remaining v1 installs a reinstall card.

## [1.28.0] - 2026-12-28

### Added

- PIN-verified loaders (SHA-256) with 6 s fetch timeout.
- Read-back verification on every save; profile schema validation.
- Fetch timeouts on router and bridge calls; speed sampling skips failed
  samples; bridge Stop button actually stops.

### Changed

- Full English UI; public IP lookup disclosed (ipapi.co with ipify fallback).

## [1.26.1] - 2026-12-26

Previous public release: English UI, generic auto-detect, Cloudflare speed
test.

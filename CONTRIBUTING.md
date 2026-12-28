# Contributing

Thanks for helping. This project welcomes outside contributions, from typo
fixes to new firmware coverage. The roadmap in `README.md` marks good first
issues with `help wanted`.

## Ground rules

- English everywhere: UI strings, code comments, commit messages, issues.
- `console.user.js` is ES5 style (`var`, `function`, no modules) so it parses
  in older userscript managers. `server.js` is modern Node.
- No dependencies in the repo. Test harnesses live outside the repo and are
  deleted after they pass.
- Never commit secrets: no serials, salts, passwords, LAN captures, or unit
  notes. Bug reports must redact them too.

## Workflow

1. Fork and branch from `main`.
2. Make the smallest change that fixes the issue. Match surrounding style.
3. After touching `console.user.js`, resync: SHA-256 into both loaders' `PIN`,
   copy the file to `docs/console.user.js`, verify with `cmp`.
4. Run `node --check` on every JS file you touched.
5. Open a pull request describing what changed, why, and how you tested it.

## Pull request checklist

- [ ] Strings and comments in English.
- [ ] `node --check` passes on all touched JS files.
- [ ] Loader `PIN` resynced and docs copy refreshed (if the console changed).
- [ ] No secrets, captures, or temp files included.
- [ ] `CHANGELOG.md` updated under Unreleased.

## Reporting bugs

Include firmware version, browser plus userscript manager, steps, and what you
expected. Paste messages as text, never screenshots of passwords. Confirm the
issue on the reference firmware when you can.

## Security issues

This is a router admin tool, so report vulnerabilities as a GitHub issue with
the word SECURITY in the title and no exploit against hardware you do not own.
Do not publish router passwords or working intrusion steps.

## License

Contributions are accepted under the MIT license in `LICENSE`.

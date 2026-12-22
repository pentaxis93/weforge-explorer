# Project instructions

This repository holds weforge.build and the Explorer, built on Radicle
Explorer. [CLAUDE.md](CLAUDE.md) holds the working conventions, and
[docs/upstream.md](docs/upstream.md) describes the upstream zones.

Decisions that bind more than one WeForge repository are recorded in weforge-commons (`rad:z4AwmzGV2fgzyck7sCvy8cwNqeJpY`), a public repository; a feature that touches such a decision cites the record there or proposes one.

## Delivery

Checks: rm -rf node_modules && scripts/weforge-check

That line is what publish's preflight runs. It removes `node_modules` first
because `npm ci` cannot remove an existing one on Babbie's shared
directories. The end-to-end suite stays out of it: run
`npm run test:e2e -- --project chromium` before a change to the site merges.

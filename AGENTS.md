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

## Branches

Kind: delivery. The canonical home is `rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy` on
Radicle, as `seed.weforge.build` serves it. GitHub holds a read-only mirror of
`main` and the tags, which only the mirror writes.

A change lands by a patch to `main`, once the checks under Delivery above
pass, with the end-to-end suite for a change to the site or a merge from
upstream, and a model of another family than its author's has reviewed it.

Work is saved once it is on `main` there, or in an open patch there that says
when it lands. A change still in work is on its branch there, owned by an open
bead of the city's that says what lands it. Push before you end, hand off, or
restart. A branch that `main` lacks and that no such patch or bead owns is
stranded, and is discarded only on the Mayor's recorded decision.

Only a tool writes `patches/<id>`: Radicle makes it for a patch's head. There
are no submodules. weforge-commons ADR 0054
(`rad:z4AwmzGV2fgzyck7sCvy8cwNqeJpY`) records the rule.

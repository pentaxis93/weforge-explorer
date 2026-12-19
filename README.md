# WeForge Explorer

WeForge Explorer is the website at [weforge.build](https://weforge.build), built on Radicle Explorer.
It serves the WeForge landing, About, and Terms pages, the [agents page](public/agents.md) for coding agents, and the Explorer, the read-only web interface for browsing the repositories, issues, and patches on the [WeForge seed](https://weforge.build/nodes/seed.weforge.build).

## Source

This repository's source is on Radicle, at `rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy`;
read it at
<https://weforge.build/nodes/seed.weforge.build/rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy>,
or clone it without credentials from
<https://seed.weforge.build/zfDzx7HXQQjT1x9ue1iMyHsjydQy.git>. GitHub holds a
read-only mirror of its main branch and tags. GitHub is not the forge this
repository is developed with: it takes no issues or pull requests. Propose a
change, or report a problem, with a patch or an issue on Radicle.

## Upstream

WeForge tracks Radicle Explorer with a small set of changes.
Upstream's RID is `rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5`.
The [canonical source](https://seed.radicle.dev/z4V1sjrXqjvFdnCUbxPFqd5p4DtH5.git) is on Radicle, with a [GitHub mirror](https://github.com/radicle-dev/radicle-explorer) as a fallback.
See [upstream provenance and updates](docs/upstream.md) for imported revisions.

## Requirements and running

Use Node 24 or later (see [.nvmrc](.nvmrc)) and npm.
From the repository root:

```sh
npm ci
npm start
```

The development server answers at http://localhost:3000 and uses the seeds in [config/default.json](config/default.json); the live service selects the WeForge seed through runtime configuration.
To start it with the landing page as the homepage and the WeForge seed, run `npm run start:landing` instead.
To write a static bundle to `build/`:

```sh
npm run build
```

This single-page application needs a rewrite rule that serves `index.html` for application routes.
For example, with Caddy:

```caddyfile
example.com {
    root * /path/to/weforge-explorer/build
    try_files {path} /index.html
    file_server
}
```

## Checks

Run checks locally from a clean checkout at the repository root:

```sh
scripts/weforge-check
```

The script runs these commands in order and stops at the first failure:

```sh
scripts/upstream-drift
npm ci
npm run check
npm run test:unit
npm run build
```

Before opening a patch, also run the HTTP client and end-to-end tests.
They need the pre-built Radicle binaries, which the first command downloads:

```sh
./scripts/install-binaries
npm run test:http-client:unit
npm run test:e2e -- --project chromium
```

The runtime configuration tests in `tests/e2e/config.spec.ts` skip unless the build enables runtime configuration.
Run them separately:

```sh
VITE_RUNTIME_CONFIG=true npm run test:e2e -- tests/e2e/config.spec.ts --project chromium
```

## Configuration

See [operator configuration](docs/configuration.md) for build and runtime settings and [examples/config.json](examples/config.json) for an illustrative WeForge configuration.
Production configuration, credentials, and service management live in a separate private operations repository.

## Contributing

Submit Radicle patches against the WeForge repository.
Follow [CONTRIBUTING.md](CONTRIBUTING.md) for code conventions and run the checks first.

## Updating from upstream

Fetch upstream and merge it on an update branch.
Use merges for updates; never rebase published WeForge history.
Run the checks and record the import date and revision.
See [the upstream update procedure](docs/upstream.md).

## License

GPL-3.0, as upstream. See [LICENSE](LICENSE).
The Rust crates under `crates/` are MIT OR Apache-2.0 as upstream; see `crates/radicle-httpd/LICENSE-MIT` and `crates/radicle-httpd/LICENSE-APACHE`.
Modified by WeForge starting 2026-09-10.
Upstream copyright notices are kept.
